import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import CategoriesFilter from "../../components/CategoriesFilter";
import List from "../../components/List";
import Pagination from "../../components/Pagination";
import { GET_QUIZZES, GET_QUIZ_CATEGORIES } from "../../graphql/queries/games";
import { userVar } from "../../lib/apolloVars";
import spinner from "../../public/img/spinner.gif";
const Quiz = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("games");
  const user = useReactiveVar(userVar);

  const [page, setPage] = useState(1);
  const { loading: quizLoading, data: quizData } = useQuery(GET_QUIZZES, {
    variables: { first: 12, page, id: router.query.category },
  });

  const { loading: quizCategoriesLoading, data: quizCategoriesData } =
    useQuery(GET_QUIZ_CATEGORIES);

  const handleQuizClick = (item: any) => {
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
      router.push(`/quiz/${item.id}`);
    }
  };

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `إختبارات | أحييني` : `Quiz | Ahyini`}
        </title>
      </Head>
      <div className="container">
        <div className="page-wrapper">
          <div className="card-inner">
            {quizCategoriesLoading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              quizCategoriesData?.quizCategories.length > 0 && (
                <CategoriesFilter
                  categories={quizCategoriesData?.quizCategories}
                />
              )
            )}
            {quizLoading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <>
                {!quizData?.quizzes?.data && (
                  <p className="noData"> {t("noQuiz")} </p>
                )}
                <List
                  data={quizData?.quizzes?.data}
                  onItemClick={handleQuizClick}
                ></List>
                <Pagination
                  page={quizData?.quizzes?.paginatorInfo.currentPage}
                  lastPage={quizData?.quizzes?.paginatorInfo.lastPage}
                  setPage={setPage}
                ></Pagination>
              </>
            )}
          </div>
        </div>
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
export default Quiz;
