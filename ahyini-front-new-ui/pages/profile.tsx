import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation, useReactiveVar } from "@apollo/client";
import TextInput from "../components/TextInput";
import { Location, Mail, Phone, User, Website } from "../components/svg";
import { UPDATE_PASSWORD, UPDATE_PROFILE } from "../graphql/mutations/auth";
import { Data } from "../helpers/interfaces";
import useApolloValidationErrorsToFormHook from "../helpers/useApolloValidationErrorsToFormHook";
import { userVar } from "../lib/apolloVars";
import editIcon from "../public/img/editIcon.png";
import styles from "../styles/Profile.module.scss";

const Profile = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("profile");
  const user: any = useReactiveVar(userVar);
  const [editMode, setEditMode] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<Data>({});
  const {
    register: registerPasswordForm,
    handleSubmit: handleSubmitPasswordForm,
    formState: { errors: updatePasswordErrors },
    setError: setUpdatePasswordError,
  } = useForm<Data>({});
  const [update, { loading, error }] = useMutation(UPDATE_PROFILE);
  useApolloValidationErrorsToFormHook(error, setError);
  const [
    updatePassword,
    { loading: loadingUpdatePassword, error: errorUpdatePassword },
  ] = useMutation(UPDATE_PASSWORD);
  useApolloValidationErrorsToFormHook(
    errorUpdatePassword,
    setUpdatePasswordError
  );

  const onSubmitProfileChanges: SubmitHandler<Data> = (data) => {
    let variables: Data = {
      ...data,
    };
    update({
      variables,
      onCompleted(data) {
        toast.success(t("savedChanges"));
        userVar(data.update);
        setEditMode(false);
      },
      onError(_error) {},
    });
  };
  const onSubmitPasswordChange: SubmitHandler<Data> = (data) => {
    updatePassword({
      variables: { ...data },
      onCompleted(data) {
        toast.success(t("savedChanges"));
        setEditMode(false);
      },
    });
  };
  const renderUserType = () => {
    switch (user?.user_type) {
      case "father":
        return t2("parent");
      case "foundation":
        return t2("foundation");
      case "student":
        return t2("student");
      default:
        return null;
    }
  };
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? "حسابي | أحييني" : "Profile | Ahyini"}
        </title>
      </Head>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.formAndElements}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <div className={styles.profileCard}>
            <div className={styles.header}>
              <div>
                <p id={styles.name}>
                  {user?.foundation?.name ||
                    (user?.father &&
                      `${user?.father?.first_name || ""} ${
                        user?.father?.last_name || ""
                      }`) ||
                    (user?.student &&
                      `${user?.student?.first_name} ${user?.student?.last_name}`)}
                </p>
                <p id={styles.type}>{renderUserType()}</p>
              </div>
              <button
                disabled={editMode || user?.user_type == "student"}
                id={styles.edit}
                onClick={() => setEditMode(true)}
              >
                <Image src={editIcon} objectFit="scale-down" alt="edit"></Image>
              </button>
            </div>
            {editMode ? (
              <div className={styles.editSection}>
                <p className={styles.heading}>{t2("personalInfos")} </p>
                <form onSubmit={handleSubmit(onSubmitProfileChanges)}>
                  {user?.user_type === "father" && (
                    <div className={styles.twoColumns}>
                      <TextInput
                        register={register}
                        labelText={t2("form.firstname")}
                        label="first_name"
                        defaultValue={user?.father.first_name}
                        error={errors.first_name}
                      ></TextInput>
                      <TextInput
                        register={register}
                        labelText={t2("form.lastname")}
                        label="last_name"
                        defaultValue={user?.father.last_name}
                        error={errors.last_name}
                      ></TextInput>
                    </div>
                  )}
                  <div className={styles.twoColumns}>
                    <TextInput
                      register={register}
                      labelText={t2("username")}
                      label="username"
                      defaultValue={user?.username}
                      error={errors.username}
                    ></TextInput>
                    <TextInput
                      register={register}
                      labelText={t2("email")}
                      label="email"
                      type="email"
                      defaultValue={user?.email}
                      error={errors.email}
                    ></TextInput>
                  </div>
                  {user?.user_type === "foundation" && (
                    <div className={styles.twoColumns}>
                      <TextInput
                        register={register}
                        labelText={t2("form.website")}
                        label="website"
                        defaultValue={user?.foundation.website}
                        error={errors.website}
                      ></TextInput>
                      <TextInput
                        register={register}
                        labelText={t2("form.address")}
                        label="address"
                        defaultValue={user?.foundation.address}
                        error={errors.address}
                      ></TextInput>
                    </div>
                  )}

                  <div
                    className={
                      user?.user_type == "foundation"
                        ? styles.twoColumns
                        : styles["twoColumns--lastOf"]
                    }
                  >
                    <TextInput
                      register={register}
                      labelText={t2("phone")}
                      label="phone"
                      defaultValue={
                        user?.father?.phone || user?.foundation?.phone
                      }
                      error={errors.phone}
                    ></TextInput>
                    {user?.user_type == "foundation" && (
                      <TextInput
                        register={register}
                        labelText={t2("name")}
                        label="name"
                        defaultValue={user?.foundation.name}
                        error={errors.name}
                      ></TextInput>
                    )}
                  </div>
                  <button
                    className={`${styles.saveProfileBtn} btn`}
                    disabled={loading}
                  >
                    {t("button.save")}
                  </button>
                </form>

                <p className={styles.heading}> {t2("security")}</p>
                <form
                  onSubmit={handleSubmitPasswordForm(onSubmitPasswordChange)}
                >
                  <div className={styles.twoColumns}>
                    <TextInput
                      register={registerPasswordForm}
                      labelText={t2("form.oldpassword")}
                      label="current_password"
                      type="password"
                      error={updatePasswordErrors.current_password}
                    ></TextInput>
                    <TextInput
                      register={registerPasswordForm}
                      labelText={t2("form.newpassword")}
                      label="password"
                      type="password"
                      error={updatePasswordErrors.password}
                    ></TextInput>
                  </div>
                  <div className={styles["twoColumns--lastOf"]}>
                    <TextInput
                      register={registerPasswordForm}
                      labelText={t2("form.password_confirm")}
                      label="password_confirmation"
                      type="password"
                      error={updatePasswordErrors.password_confirmation}
                    ></TextInput>
                  </div>
                  <div className={styles.buttons}>
                    <button
                      className={`${styles.saveProfileBtn} btn--red ${styles.red}`}
                      onClick={() => setEditMode(false)}
                    >
                      {t("button.cancel")}
                    </button>

                    <button
                      className={`${styles.saveProfileBtn} btn`}
                      disabled={loadingUpdatePassword}
                    >
                      {t2("form.savepassword")}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className={styles.details}>
                <div>
                  <span className={styles.key}>
                    <span className={styles.icon}>
                      <User></User>
                    </span>
                    {user?.user_type == "foundation"
                      ? t2("name")
                      : t2("fullname")}
                    :
                  </span>
                  {user?.foundation && user.foundation.name}
                  {user?.father &&
                    `${user.father.first_name || ""} ${
                      user.father.last_name || ""
                    } `}
                  {user?.student &&
                    `${user.student.first_name} ${user.student.last_name} `}
                </div>
                <div>
                  <span className={styles.key}>
                    <span className={styles.icon}>
                      <User></User>
                    </span>
                    {t2("username")} :
                  </span>
                  {user?.username}
                </div>
                {user?.user_type !== "student" && (
                  <div>
                    <span className={styles.key}>
                      <span className={styles.icon}>
                        <Mail></Mail>
                      </span>
                      {t2("email")} :
                    </span>
                    {user?.email}
                  </div>
                )}

                {user?.user_type !== "student" && (
                  <div>
                    <span className={styles.key}>
                      <span className={styles.icon}>
                        <Phone></Phone>
                      </span>
                      {t2("phone")} :
                    </span>
                    {user?.father?.phone || user?.foundation?.phone}
                  </div>
                )}
                {user?.user_type === "foundation" && (
                  <>
                    <div>
                      <span className={styles.key}>
                        <span className={styles.icon}>
                          <Website></Website>
                        </span>
                        {t2("form.website")} :
                      </span>
                      {user?.foundation?.website}
                    </div>
                    <div>
                      <span className={styles.key}>
                        <span className={styles.icon}>
                          <Location></Location>
                        </span>
                        {t2("form.address")} :
                      </span>
                      {user?.foundation?.address}
                    </div>
                  </>
                )}
              </div>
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
      ...(await serverSideTranslations(locale, ["common", "profile"])),
    },
  };
}
export default Profile;
