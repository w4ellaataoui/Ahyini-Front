import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import CategoriesFilter from "../../components/CategoriesFilter";
import List from "../../components/List";
import Pagination from "../../components/Pagination";
import { GET_VIDEOS } from "../../graphql/queries/videos";
import { userVar } from "../../lib/apolloVars";
import spinner from "../../public/img/spinner.gif";
import styles from "../../styles/Videos.module.scss";

const Videos = () => {
  const router = useRouter();
  const [query, setQuery] = useState<any>(router.query.query || "");
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("videos");
  const user = useReactiveVar(userVar);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("");
  let queryVars: any = { first: 9, page };
  if (category === "recent")
    queryVars["orderBy"] = [{ column: "CREATED_AT", order: "DESC" }];
  if (category === "cartoon") queryVars["type"] = "Cartoon";

  if (router.query.query) queryVars["term"] = router.query.query;
  const { loading: videosLoading, data: videosData } = useQuery(GET_VIDEOS, {
    variables: queryVars,
  });
  const onVideoSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(
      `/videos?category=${router.query.category || ""}&query=${query}`
    );
  };
  const videosCategories = [
    {
      id: "",
      name: t2("all"),
    },
    {
      id: "recent",
      name: t2("recent"),
    },
    {
      id: "cartoon",
      name: t2("cartoon"),
    },
  ];
  const handleVideoClick = (item: any) => {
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
      router.push(`/videos/${item.id}`);
    }
  };

  useEffect(() => {
    setCategory((router.query.category as string) || "");
    setPage(1);
  }, [router.query]);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `فيديوهات | أحييني` : `Videos | Ahyini`}
        </title>
      </Head>
      <div className="container">
        <form onSubmit={onVideoSearch} className={styles.searchForm}>
          <input
            type="text"
            name="searchInput"
            id="searchInput"
            value={query}
            placeholder={t2("find")}
            onChange={(e) => {
              setQuery(e.target.value);
            }}
          />
          <button className="btn">{t("button.search")} </button>
        </form>
        <CategoriesFilter
          categories={videosCategories}
          query={query}
        ></CategoriesFilter>
        {videosLoading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <>
            {videosData?.videos?.data.length == 0 && (
              <p className="noData">{t("noVideos")} </p>
            )}
            <List
              data={[...videosData?.videos?.data, ...videosData?.videos?.data]}
              onItemClick={handleVideoClick}
            ></List>
            <Pagination
              page={videosData?.videos?.paginatorInfo.currentPage}
              lastPage={videosData?.videos?.paginatorInfo.lastPage}
              setPage={setPage}
            ></Pagination>
          </>
        )}
      </div>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "videos"])),
    },
  };
}
export default Videos;
