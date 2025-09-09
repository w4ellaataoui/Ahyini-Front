import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import CategoriesFilter from "../../../components/CategoriesFilter";
import List from "../../../components/List";
import Pagination from "../../../components/Pagination";
import {
  GET_CARTOONS,
  GET_CARTOONS_CATEGORIES,
} from "../../../graphql/queries/videos";
import { userVar } from "../../../lib/apolloVars";
import spinner from "../../../public/img/spinner.gif";

const CartoonsCategory = () => {
  const { t } = useTranslation("common");
  const user = useReactiveVar(userVar);

  const router = useRouter();
  const { loading: cartoonsCategoriesLoading, data: cartoonsCategoriesData } =
    useQuery(GET_CARTOONS_CATEGORIES);
  const [page, setPage] = useState(1);
  let queryVars: any = { first: 9, page };
  if (router.query.category !== "all") queryVars["id"] = router.query.category;

  const { loading: cartoonsLoading, data: cartoonsData } = useQuery(
    GET_CARTOONS,
    {
      variables: queryVars,
    }
  );
  const handleCartoonClick = (item: any) => {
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
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `صور متحركة | أحييني` : `Cartoons | Ahyini`}
        </title>
      </Head>
      <main className={`container `}>
        {cartoonsCategoriesLoading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          cartoonsCategoriesData?.cartoonCategories?.length > 0 && (
            <CategoriesFilter
              categories={cartoonsCategoriesData?.cartoonCategories}
            />
          )
        )}
        {cartoonsLoading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <>
            {cartoonsData?.cartoons?.length == 0 && (
              <p className="noData">{t("noCartoons")} </p>
            )}
            <List
              data={cartoonsData?.cartoons?.data}
              onItemClick={handleCartoonClick}
            ></List>
            <Pagination
              page={cartoonsData?.cartoons?.paginatorInfo.currentPage}
              lastPage={cartoonsData?.cartoons?.paginatorInfo.lastPage}
              setPage={setPage}
            ></Pagination>
          </>
        )}
      </main>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
export default CartoonsCategory;
