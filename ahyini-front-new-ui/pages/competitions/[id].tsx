import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";
import { ApolloClient, useQuery } from "@apollo/client";
import { GET_COMPETETION } from "../../graphql/queries/competitions";
import { addApolloState, initializeApollo } from "../../lib/apolloClient";
import competitionPlaceholderImg from "../../public/img/competetion-placeholder.jpg";
import styles from "../../styles/EventDetails.module.scss";

const CompetetionDetails = () => {
  const router = useRouter();
  const { data } = useQuery(GET_COMPETETION, {
    variables: {
      id: router.query.id,
    },
  });
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? `مسابقة :  ${data?.competitionById.title || ""}`
            : `Compétition : ${data?.competitionById.title || ""}`}
        </title>
      </Head>
      <main className={`container ${styles.wrapper}`}>
        <div className="page-wrapper">
          {data?.competitionById && (
            <>
              <h1 className="heading--small">{data?.competitionById.title}</h1>
              <img
                className={styles.image}
                src={
                  data?.competitionById.image || competitionPlaceholderImg.src
                }
                alt="thumb"
              />
              <p className={styles.date}>
                {new Date(data?.competitionById.start_at).toLocaleDateString(
                  "en-GB"
                )}
              </p>
              <section className={styles.description}>
                {data?.competitionById.description}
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
    query: GET_COMPETETION,
    variables: {
      id: queryParam,
    },
  });
  return addApolloState(client, {
    props: { ...(await serverSideTranslations(locale, ["common"])) },
  });
}
export default CompetetionDetails;
