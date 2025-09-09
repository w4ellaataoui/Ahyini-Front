import { createUploadLink } from "apollo-upload-client";
import merge from 'deepmerge'
import isEqual from 'lodash.isequal'
import Router from "next/router";
import { useMemo } from 'react'
import { toast } from "react-toastify";
import { ApolloClient, InMemoryCache, from } from '@apollo/client'
import { setContext } from "@apollo/client/link/context";
import { onError } from '@apollo/client/link/error'
import { getTokenFromLocalStorage } from "../helpers/index";
import { userVar } from "./apolloVars";

export const APOLLO_STATE_PROP_NAME = '__APOLLO_STATE__'

let apolloClient

const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
    if (graphQLErrors)
        graphQLErrors.forEach(({ message, locations, path }) =>
            console.log(
                `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
            )
        )
    if (networkError) toast.error(operation.getContext().headers['Accept-Language'] === 'ar' ? 'خطأ في الشبكة' : 'Problème de réseau', {
        toastId: "networkError"
    })
    //authorization errors interceptor
    if (
        graphQLErrors?.length &&
        graphQLErrors[0].extensions?.category == "authentication"
    ) {
        userVar(null);
        if (window.localStorage) {
            window.localStorage.removeItem("token");
            window.localStorage.removeItem("user");
        }
    }
    //bad request errors interceptor

    if (
        graphQLErrors?.length &&
        graphQLErrors[0].extensions?.category == "bad_request"
    ) {
        toast.error(graphQLErrors[0].message);
    }
    //internal error interceptor
    if (
        graphQLErrors?.length &&
        ["internal", "schema", "graphql"].includes(graphQLErrors[0].extensions?.category)
    ) {

        toast.error(operation.getContext().headers['Accept-Language'] === 'ar' ? 'حدث خطأ ! ' : 'Une erreur a eu lieu !', {
            toastId: "serverError"
        });
    }
    //not found interceptor 
    if (
        graphQLErrors?.length &&
        graphQLErrors[0].extensions?.category == "NOT_FOUND"
    ) {

        Router.push('/404')
    }
})

const authLink = (locale) => {
    return setContext((_, { headers }) => {
        const token = getTokenFromLocalStorage();
        return {
            headers: {
                ...headers,
                authorization: token ? `Bearer ${token}` : "",
                "Accept-Language": typeof window === "undefined" ? locale : Router.locale,
            },
            credentials: 'same-origin'
        };
    });

}
function createApolloClient(locale = null) {
    return new ApolloClient({
        ssrMode: typeof window === 'undefined',
        link: from([
            errorLink,
            authLink(locale).concat(
                createUploadLink({
                    uri: process.env.SERVER_URL,
                })
            ),
        ]),
        cache: new InMemoryCache({
            typePolicies: {
                Query: {
                    fields: {
                        events: {
                            // Don't cache separate results based on
                            // any of this field's arguments.
                            keyArgs: false,

                            // Concatenate the incoming list items with
                            // the existing list items.
                            //@ts-ignore
                            merge(existing, incoming = {}) {
                                let oldValues = existing ? existing.data : [];
                                const data = [...oldValues, ...incoming.data]
                                if (existing && existing.paginatorInfo) return { paginatorInfo: incoming.paginatorInfo, data: data }
                                else {
                                    return { ...incoming }
                                }
                            },
                        }
                    },
                },
            },
        }),
    })
}

export function initializeApollo(initialState = null, locale = null) {
    const _apolloClient = apolloClient ?? createApolloClient(locale)

    // If your page has Next.js data fetching methods that use Apollo Client, the initial state
    // gets hydrated here
    if (initialState) {
        // Get existing cache, loaded during client side data fetching
        const existingCache = _apolloClient.extract()

        // Merge the initialState from getStaticProps/getServerSideProps in the existing cache
        const data = merge(existingCache, initialState, {
            // combine arrays using object equality (like in sets)
            arrayMerge: (destinationArray, sourceArray) => [
                ...sourceArray,
                ...destinationArray.filter((d) =>
                    sourceArray.every((s) => !isEqual(d, s))
                ),
            ],
        })

        // Restore the cache with the merged data
        _apolloClient.cache.restore(data)
    }

    // For SSG and SSR always create a new Apollo Client
    if (typeof window === 'undefined') return _apolloClient
    // Create the Apollo Client once in the client
    if (!apolloClient) apolloClient = _apolloClient
    return _apolloClient
}

export function addApolloState(client, pageProps) {
    if (pageProps?.props) {
        pageProps.props[APOLLO_STATE_PROP_NAME] = client.cache.extract()
    }

    return pageProps
}

export function useApollo(pageProps) {
    const state = pageProps[APOLLO_STATE_PROP_NAME]
    const store = useMemo(() => initializeApollo(state), [state])
    return store
}