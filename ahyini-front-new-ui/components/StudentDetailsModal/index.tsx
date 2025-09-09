import { useTranslation } from "next-i18next";
import Image from "next/image";
import React from "react";
import { useQuery } from "@apollo/client";
import { GET_STUDENT } from "../../graphql/queries/dashboard";
import spinner from "../../public/img/spinner.gif";
import { Calendar, Gender, Update, User } from "../svg";
import styles from "./StudentDetailsModal.module.scss";

const StudentDetailsModal = ({ id }: { id: number }) => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("parent");

  const { loading, data } = useQuery(GET_STUDENT, {
    variables: { student_id: id },
  });

  return (
    <div>
      {loading ? (
        <div className="spinner">
          <Image src={spinner} alt="spinner"></Image>
        </div>
      ) : (
        <div className={styles.details}>
          <div>
            <span className={styles.key}>
              <span className={styles.icon}>
                <User></User>
              </span>
              {t2("studentDetailsModal.fullname")} :
            </span>
            {data?.studentById.student.first_name}
          </div>
          <div>
            <span className={styles.key}>
              <span className={styles.icon}>
                <User></User>
              </span>
              {t2("studentDetailsModal.username")} :
            </span>
            {data?.studentById.username}
          </div>
          <div>
            <span className={styles.key}>
              <span className={styles.icon}>
                <Gender></Gender>
              </span>
              {t2("studentDetailsModal.gender")} :
            </span>
            {data?.studentById.student.gender}
          </div>
          <div>
            <span className={styles.key}>
              <span className={styles.icon}>
                <Calendar></Calendar>
              </span>
              {t2("studentDetailsModal.createdAt")} :
            </span>

            {new Date(
              data?.studentById.student.created_at.replace(/-/g, "/")
            ).toLocaleDateString("en-GB")}
          </div>
          <div>
            <span className={styles.key}>
              <span className={styles.icon}>
                <Update></Update>
              </span>
              {t2("studentDetailsModal.updatedAt")} :
            </span>
            {new Date(
              data?.studentById.student.updated_at.replace(/-/g, "/")
            ).toLocaleDateString("en-GB")}
          </div>
        </div>
      )}
    </div>
  );
};
export default StudentDetailsModal;
