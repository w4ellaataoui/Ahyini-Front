import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useQuery } from "@apollo/client";
import EventList from "../../components/EventList";
import { DoubleArrowsRight } from "../../components/svg";
import { GET_EVENTS } from "../../graphql/queries/events";
import styles from "../../styles/Evenements.module.scss";

const Evenements = () => {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [page, setPage] = useState(1);
  const { loading, data, fetchMore } = useQuery(GET_EVENTS, {
    variables: { first: 3, page: 1 },
    onCompleted: () => {
      setPage(page + 1);
    },
  });
  const loadMore = () => {
    fetchMore({
      variables: {
        first: 3,
        page,
      },
    });
  };

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `فعاليات | أحييني` : `Événements | Ahyini`}
        </title>
      </Head>
      <div className="page-wrapper">
        <div
          className={`container ${
            data?.events.data.length == 0
              ? styles["wrapper--empty"]
              : styles.wrapper
          }`}
        >
          <h1 className="txt-heading">{t("events")} </h1>
          <EventList
            events={data?.events.data}
            // {data?.events.data}
            loading={loading}
          ></EventList>
          {data?.events.paginatorInfo?.hasMorePages && (
            <button id={styles.loadMore} className="btn" onClick={loadMore}>
              {t("button.load")}
              <span
                className="arrow"
                style={
                  router.locale === "ar" ? { left: "8%", right: "auto" } : {}
                }
              >
                <DoubleArrowsRight></DoubleArrowsRight>
              </span>
            </button>
          )}
          {data?.events.data.length == 0 && (
            <p className={styles.noData}>{t("noEvents")} </p>
          )}
        </div>
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
export default Evenements;
