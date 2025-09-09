import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import { ApolloClient, useQuery } from "@apollo/client";
import { GET_EVENT } from "../../graphql/queries/events";
import { addApolloState, initializeApollo } from "../../lib/apolloClient";
import placeholderImg from "../../public/img/event-placeholder.png";
import styles from "../../styles/EventDetails.module.scss";

const EventDetails = () => {
  const router = useRouter();
  const { data } = useQuery(GET_EVENT, {
    variables: {
      id: router.query.id,
    },
  });
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? `فعالية :  ${data?.eventById.title || ""}`
            : `Événement: ${data?.eventById.title || ""}`}
        </title>
      </Head>

      <main className={`container ${styles.wrapper}`}>
        <div className="page-wrapper">
          {data?.eventById && (
            <>
              <h1 className="heading--small">{data?.eventById.title}</h1>
              <img
                className={styles.image}
                src={data?.eventById.image || placeholderImg.src}
                alt="thumb"
              />
              <p className={styles.date}>
                {new Date(
                  data?.eventById.start_at.replace(/-/g, "/")
                ).toLocaleDateString("en-GB")}
              </p>
              <section className={styles.description}>
                {data?.eventById.description}
              </section>
            </>
          )}
        </div>
      </main>
    </>
  );
};
export async function getServerSideProps({
  locale,
  params,
}: {
  locale: any;
  params: any;
}) {
  const client: ApolloClient<any> = initializeApollo(null, locale);
  const queryParam = params.id;
  await client.query({
    query: GET_EVENT,
    variables: {
      id: queryParam,
    },
  });
  return addApolloState(client, {
    props: { ...(await serverSideTranslations(locale, ["common"])) },
  });
}
export default EventDetails;
