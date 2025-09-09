import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation } from "@apollo/client";
import TextInput from "../components/TextInput";
import { FORGET_PASSWORD, RESET_PASSWORD } from "../graphql/mutations/auth";
import { Data } from "../helpers/interfaces";
import useApolloValidationErrorsToFormHook from "../helpers/useApolloValidationErrorsToFormHook";
import styles from "../styles/ForgetPassword.module.scss";

const ForgetPassword = () => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("forgotPassword");
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<Data>();
  const {
    register: registerNewPassword,
    handleSubmit: handleSubmitNewPassword,
    formState: { errors: errorsNewPassword },
    setError: setErrorNewPassword,
  } = useForm<Data>();
  const [forgotPassword, { loading }] = useMutation(FORGET_PASSWORD);
  const [resetPassword, { loading: loadingNewPassword, error }] =
    useMutation(RESET_PASSWORD);
  const router = useRouter();
  const [newPasswordForm, setNewPasswordForm] = useState(false);

  useApolloValidationErrorsToFormHook(error, setErrorNewPassword);

  const onSubmit: SubmitHandler<Data> = (data) => {
    if (!data.email)
      return setError("email", {
        type: "required",
        message: t2("error"),
      });
    forgotPassword({
      variables: {
        ...data,
      },
      onCompleted(data) {
        setNewPasswordForm(true);
        toast(data.forgotPassword, {
          type: "info",
        });
      },
      onError(error) {
        console.log(error.graphQLErrors);
      },
    });
  };
  const onSubmitNewPassword: SubmitHandler<Data> = (data) => {
    resetPassword({
      variables: {
        ...data,
      },
      onCompleted(data) {
        toast.success(data.resetPassword);
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      },
      onError(_error) {},
    });
  };

  return (
    <div className={`container ${styles.wrapper}`}>
      <div className={styles.formAndElements}>
        <div className={`${styles.element} ${styles.element1}`} />
        <div className={`${styles.element} ${styles.element4}`} />
        <div className={`${styles.element} ${styles.element5}`} />
        {newPasswordForm ? (
          <form onSubmit={handleSubmitNewPassword(onSubmitNewPassword)}>
            <h1 className={styles.heading}>{t2("heading")} </h1>
            <p>{t2("insertPassword")} :</p>
            <TextInput
              labelText={t2("form.email")}
              type="email"
              label="email"
              register={registerNewPassword}
              error={errorsNewPassword.email}
            ></TextInput>
            <TextInput
              labelText={t2("form.newpassword")}
              type="password"
              label="password"
              register={registerNewPassword}
              error={errorsNewPassword.password}
            ></TextInput>
            <TextInput
              labelText={t2("form.password_confirm")}
              type="password"
              label="password_confirmation"
              register={registerNewPassword}
            ></TextInput>
            <TextInput
              labelText={t2("form.code")}
              type="text"
              label="code"
              register={registerNewPassword}
              error={errorsNewPassword.code}
            ></TextInput>
            <button disabled={loadingNewPassword} className="btn" type="submit">
              {t("button.validate")}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.heading}>{t2("heading")} </h1>
            <p>{t2("notice")} :</p>
            <TextInput
              labelText={t2("form.email")}
              type="email"
              label="email"
              register={register}
              error={errors.email}
            ></TextInput>
            <button disabled={loading} className="btn" type="submit">
              {t("button.validate")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "forgotPassword"])),
    },
  };
}
export default ForgetPassword;
