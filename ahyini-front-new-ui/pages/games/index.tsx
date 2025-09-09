import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import List from "../../components/List";
import Pagination from "../../components/Pagination";
import { GET_DEVELOPMENT_GAMES } from "../../graphql/queries/games";
import { userVar } from "../../lib/apolloVars";
import durable from "../../public/img/durable.png";
import spinner from "../../public/img/spinner.gif";

const Games = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("games");
  const user = useReactiveVar(userVar);

  const [page, setPage] = useState(1);
  const { loading, data } = useQuery(GET_DEVELOPMENT_GAMES, {
    variables: { first: 8, page },
  });
  const handleGameClick = (item: any) => {
    if (item.restricted) {
      if (user) {
        return router.push({
          pathname: `/offers`,
          query: {
            restricted: true,
          },
        });
      } else {
        toast.info(t("restrictedClickAlert"));
        return router.push("/guest");
      }
    } else {
      router.push(`/games/${item.identifier}`);
    }
  };
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? ` ألعاب التنمية المستدامة | أحييني`
            : `Jeux développmment durable | Ahyini`}
        </title>
      </Head>
      <div className="container">
        <h1 className="heading--content" style={{ marginTop: 0 }}>
          <div className="headingIcon">
            <Image src={durable} layout="fill" objectFit="contain" alt=""></Image>
          </div>
          {t2("developmentGames")}
        </h1>
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <>
            {!data?.games?.data && <p className="noData"> {t("noGames")} </p>}
            <List data={data?.games.data} onItemClick={handleGameClick}></List>
            <Pagination
              page={data?.games.paginatorInfo.currentPage}
              lastPage={data?.games.paginatorInfo.lastPage}
              setPage={setPage}
            ></Pagination>
          </>
        )}
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "games"])),
    },
  };
}
export default Games;
