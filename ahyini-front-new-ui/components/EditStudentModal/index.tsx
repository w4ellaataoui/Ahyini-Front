import { useTranslation } from "next-i18next";
import Image from "next/image";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation } from "@apollo/client";
import { UPDATE_STUDENT } from "../../graphql/mutations/dashboard";
import { Data } from "../../helpers/interfaces";
import styles from "../AddStudentForm/AddStudentForm.module.scss";
import Select from "../Select";
import TextInput from "../TextInput";
const EditStudentModal = ({
  id,
  setModalState,
  student,
  refetch,
}: {
  id: number;
  setModalState: any;
  student: any;
  refetch: any;
}) => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("parent");
  const genderOptions = [
    { value: "BOY", label: t2("addStudentForm.boy") },
    { value: "GIRL", label: t2("addStudentForm.girl") },
  ];
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
    setError,
    clearErrors,
    control,
  } = useForm<Data>({});
  console.log(student);
  const [updateStudent, { loading }] = useMutation(UPDATE_STUDENT);
  const onSubmit: SubmitHandler<Data> = (data) => {
    let variables: any = { ...data, student_id: student.id };
    if (data?.gender?.value) {
      variables["gender"] = data.gender.value;
    }
    updateStudent({
      variables,
      onCompleted(data) {
        toast.success(data.updateStudent);
        refetch();
        setModalState(false);
      },
      onError(error) {
        toast.error(t("errorOccured"));
      },
    });
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.twoColumns}>
        <TextInput
          register={register}
          labelText={t2("addStudentForm.firstname")}
          label="first_name"
          defaultValue={student.student.first_name}
          error={errors.first_name}
        ></TextInput>
        <TextInput
          register={register}
          labelText={t2("addStudentForm.lastname")}
          label="last_name"
          defaultValue={student.student.last_name}
          error={errors.last_name}
        ></TextInput>
      </div>
      <div className={styles.twoColumns}>
        <TextInput
          register={register}
          labelText={t2("addStudentForm.username")}
          label="username"
          defaultValue={student.username}
          error={errors.username}
        ></TextInput>
        <TextInput
          register={register}
          labelText={t2("addStudentForm.birthdate")}
          label="birthdate"
          type="date"
          defaultValue={student.student.birthdate?.split(" ")[0] || ""}
          error={errors.birthdate}
        ></TextInput>
      </div>
      <div className={styles["twoColumns--lastOf"]}>
        <Select
          value={
            student.student.gender.toLowerCase() === "garçon"
              ? genderOptions[0]
              : genderOptions[1]
          }
          control={control}
          options={genderOptions}
          error={errors.gender}
        ></Select>
      </div>

      <button className="btn" disabled={loading}>
        {t("button.submit")}
      </button>
    </form>
  );
};
export default EditStudentModal;
