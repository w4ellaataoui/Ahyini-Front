import { useTranslation } from "next-i18next";
import Image from "next/image";
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useForm } from "react-hook-form";
import { ApolloError } from "@apollo/client";
import { Data } from "../../helpers/interfaces";
import useApolloValidationErrorsToFormHook from "../../helpers/useApolloValidationErrorsToFormHook";
import trashIcon from "../../public/img/trash.png";
import Select from "../Select";
import TextInput from "../TextInput";
import styles from "./AddStudentForm.module.scss";

const AddStudentForm = forwardRef<unknown, any>(({ removeForm, id }, ref) => {
  const { t } = useTranslation("parent");
  const formRef = useRef<any>();
  const genderOptions = [
    { value: "BOY", label: t("addStudentForm.boy") },
    { value: "GIRL", label: t("addStudentForm.girl") },
  ];
  const {
    register,
    getValues,
    formState: { errors },
    setError,
    clearErrors,
    control,
  } = useForm<Data>({});
  const [apolloError, setApolloError] = useState(new ApolloError({}));
  useApolloValidationErrorsToFormHook(apolloError, setError);
  useImperativeHandle(ref, () => ({
    getValues() {
      if (!document.body.contains(formRef.current)) return null;
      return getValues();
    },
    setErrors(error: any) {
      setApolloError(error);
    },
    clearErrors() {
      clearErrors();
    },
    delete: () => {
      formRef.current.remove();
    },
    getFormRef: () => {
      return formRef.current;
    },
    getFormId: () => {
      return id;
    },
  }));
  const handleDeleteForm = () => {
    removeForm(id, ref);
    // formRef.current.remove();
  };

  return (
    <form className={styles.form} ref={formRef}>
      <span className={styles.cancel} onClick={handleDeleteForm}>
        <span className={styles.cancelIcon}>
          <Image
            src={trashIcon}
            layout="fill"
            objectFit="cover"
            alt="supprimer"
          ></Image>
        </span>
      </span>
      <div className={styles.twoColumns}>
        <TextInput
          register={register}
          labelText={t("addStudentForm.firstname")}
          label="first_name"
          error={errors.first_name}
        ></TextInput>
        <TextInput
          register={register}
          labelText={t("addStudentForm.lastname")}
          label="last_name"
          error={errors.last_name}
        ></TextInput>
      </div>
      <div className={styles.twoColumns}>
        <TextInput
          register={register}
          labelText={t("addStudentForm.username")}
          label="username"
          error={errors.username}
        ></TextInput>
        <TextInput
          register={register}
          labelText={t("addStudentForm.birthdate")}
          label="birthdate"
          type="date"
          error={errors.birthdate}
        ></TextInput>
      </div>
      <div className={styles["twoColumns--lastOf"]}>
        <Select
          control={control}
          options={genderOptions}
          error={errors.gender}
        ></Select>
      </div>

      <div className={styles.divider}></div>
    </form>
  );
});
AddStudentForm.displayName = "AddStudentForm";

export default AddStudentForm;
