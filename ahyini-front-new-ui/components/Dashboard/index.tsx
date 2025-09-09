import _pick from "lodash.pick";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import React, { createRef, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ApolloError, useMutation, useQuery } from "@apollo/client";
import { CREATE_STUDENTS } from "../../graphql/mutations/dashboard";
import { GET_STATISTICS } from "../../graphql/queries/dashboard";
import { formatDuration, uuidv4 } from "../../helpers";
import addIcon from "../../public/img/add-icon.png";
import addStudentIcon from "../../public/img/add-student-icon.png";
import spinner from "../../public/img/spinner.gif";
import AddStudentForm from "../AddStudentForm";
import Modal from "../Modal";
import Table from "../Table";
import styles from "./Dashboard.module.scss";
const Dashboard = () => {
  const { t, i18n } = useTranslation("common");
  const { t: t2 } = useTranslation("parent");
  const tableRef: any = useRef();
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);
  const { loading: statisticsLoading, data: statisticsData } =
    useQuery(GET_STATISTICS);
  const firstFormRef = useRef();
  const [formList, setFormList] = useState<JSX.Element[]>([
    <AddStudentForm
      key={uuidv4()}
      id={uuidv4()}
      ref={firstFormRef}
    ></AddStudentForm>,
  ]);

  const [formRefs, setformRefs] = useState<any>([firstFormRef]);

  const removeForm = async (id: number) => {
    setformRefs((oldRefs: any) => {
      const newRefs = oldRefs.filter(
        (ref: any) => ref.current.getFormId() !== id
      );
      return newRefs;
    });

    await setFormList((_formList) => {
      return _formList.filter((form: any) => form.props.id !== id);
    });
  };

  const handleAddForm = async () => {
    const formRef = createRef();
    setformRefs([...formRefs, formRef]);
    const newList = [
      ...formList,
      <AddStudentForm
        key={uuidv4()}
        id={uuidv4()}
        removeForm={removeForm}
        ref={formRef}
      ></AddStudentForm>,
    ];
    await setFormList(newList);
  };
  const [createSudents, { loading: createSudentsLoading }] =
    useMutation(CREATE_STUDENTS);
  const handleBulkInsertStudents = () => {
    formRefs.forEach((formRef: any) => formRef.current?.clearErrors());
    const students = formRefs.map((formRef: any) => {
      const formValues = formRef.current?.getValues();
      if (!formValues) return null;
      return {
        ...formValues,
        gender: formValues.gender ? formValues.gender.value : "",
      };
    });
    createSudents({
      variables: {
        students: students.filter((student: any) => student),
      },
      onCompleted(_data) {
        toast.success(t("operationSuccessful"));
        setIsAddStudentModalOpen(false);
        tableRef?.current?.refetchData();
      },
      onError(error) {
        const graphqlErrors = Array.from(Array(formList.length).keys()).map(
          (i) => {
            const extractValidationErrors = () => {
              const validaitonErrors = _pick(
                error.graphQLErrors[0]?.extensions.validation,
                //@ts-ignore

                Object.keys(
                  //@ts-ignore

                  error.graphQLErrors[0]?.extensions.validation || {}
                ).filter((key) => {
                  return key.startsWith(`students.${i}`);
                })
              );
              let newValidationErrors: Object = {};
              Object.keys(validaitonErrors).forEach((key) => {
                const renamedKey = key.replace(`students.${i}.`, "");
                newValidationErrors[renamedKey as keyof Object] =
                  validaitonErrors[key as keyof Partial<unknown>];
              });
              return newValidationErrors;
            };
            let formGraphQLErrors = {
              ...error.graphQLErrors[0],
              extensions: {
                validation: extractValidationErrors(),
              },
            };
            const formError = new ApolloError({
              //@ts-ignore
              graphQLErrors: [formGraphQLErrors],
            });

            return formError;
          }
        );
        formRefs.forEach((form: any, i: number) =>
          form.current.setErrors(graphqlErrors[i])
        );
      },
    });
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1>{t2("heading")} </h1>
        <button
          className={`btn--red ${styles.addStudent}`}
          onClick={() => {
            setIsAddStudentModalOpen(true);
          }}
        >
          {t2("addStudent")}
          <div className="icon">
            <Image src={addIcon} layout="fill" objectFit={"scale-down"}></Image>
          </div>
        </button>
      </div>
      {isAddStudentModalOpen && (
        <Modal
          isOpen={isAddStudentModalOpen}
          shouldCloseOnOverlayClick={false}
          onRequestClose={() => {
            setformRefs([firstFormRef]);
            setFormList([
              <AddStudentForm
                key={0}
                id={1}
                ref={firstFormRef}
              ></AddStudentForm>,
            ]);
            setIsAddStudentModalOpen(false);
          }}
          name={`${t2("addStudent")}`}
        >
          <div className={styles.addModal}>
            {formList}
            <button
              className={`btn--green ${styles.addAnother}`}
              onClick={handleAddForm}
            >
              {`+ ${t("button.add")}`}
            </button>
            <button
              disabled={createSudentsLoading}
              className={`btn ${styles.addStudents}`}
              onClick={handleBulkInsertStudents}
            >
              <div className="icon">
                <Image
                  src={addStudentIcon}
                  layout="fill"
                  objectFit={"scale-down"}
                ></Image>
              </div>
              {`${t("button.add")}`}
            </button>
          </div>
        </Modal>
      )}
      {statisticsLoading ? (
        <div className="spinner">
          <Image src={spinner} alt="spinner"></Image>
        </div>
      ) : (
        <>
          {statisticsData?.statistics && (
            <div className={styles.stats}>
              <div className={styles.card}>
                <span>{statisticsData?.statistics.score}</span>
                {t2("averageScore")}
              </div>
              <div className={styles.card}>
                <span>
                  {formatDuration(
                    statisticsData?.statistics?.duration,
                    i18n.language
                  )}
                </span>
                {t2("totalTime")}
              </div>
            </div>
          )}
        </>
      )}

      {/* table */}
      <Table ref={tableRef}></Table>
    </div>
  );
};
export default Dashboard;
