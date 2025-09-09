import { useTranslation } from "next-i18next";
import React from "react";
import { RightChevron } from "../svg";
import LeftChevron from "../svg/LeftChevron";
import styles from "./Pagination.module.scss";

const Pagination = ({
  page,
  lastPage,
  setPage,
}: {
  page: number;
  lastPage: number;
  setPage: Function;
}) => {
  const { t, i18n } = useTranslation("common");
  const handleNextPage = () => {
    //scroll to top of page
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(page + 1);
  };
  const handlePreviousPage = () => {
    //scroll to top of page
    window.scrollTo({ top: 0, behavior: "smooth" });

    setPage(page - 1);
  };
  return page !== undefined && lastPage !== undefined ? (
    <div className={styles.pagination}>
      <p> {`  ${t("page")} : ${page} ${t("of")} ${lastPage}`}</p>
      <button disabled={page === 1} onClick={handlePreviousPage}>
        {i18n.language == "ar" ? (
          <RightChevron width={12} height={12}></RightChevron>
        ) : (
          <LeftChevron width={12} height={12}></LeftChevron>
        )}
      </button>
      <button disabled={page === lastPage} onClick={handleNextPage}>
        {i18n.language == "ar" ? (
          <LeftChevron width={12} height={12}></LeftChevron>
        ) : (
          <RightChevron width={12} height={12}></RightChevron>
        )}
      </button>
    </div>
  ) : null;
};

export default Pagination;
