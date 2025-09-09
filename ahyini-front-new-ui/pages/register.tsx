import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { useMutation } from "@apollo/client";
import FacebookLogin from "@greatsumini/react-facebook-login";
import { GoogleLogin } from "@react-oauth/google";
import RadioButtons from "../components/RadioButtons";
import TextInput from "../components/TextInput";
import { REGISTER, REGISTER_SOCIAL } from "../graphql/mutations/auth";
import { parseJwt } from "../helpers";
import { Data } from "../helpers/interfaces";
import useApolloValidationErrorsToFormHook from "../helpers/useApolloValidationErrorsToFormHook";
import { redirectedAfterLogin, userVar } from "../lib/apolloVars";
import fbLogo from "../public/img/facebook.png";
import googleLogo from "../public/img/google.png";
import styles from "../styles/Register.module.scss";

const Register = () => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("register");
  const {
    control,
    register,
    formState: { errors },
    handleSubmit,
    setError,
    setValue,
    clearErrors,
  } = useForm<Data>();
  const userType = useWatch({
    control,
    defaultValue: "father",
    name: "user_type",
  });
  const [registerUser, { loading, error }] = useMutation(REGISTER);
  useApolloValidationErrorsToFormHook(error, setError);

  const [
    socialRegister,
    { loading: socialRegisterLoading, error: socialRegisterError },
  ] = useMutation(REGISTER_SOCIAL);

  const router = useRouter();
  const [acceptPolicy, setAcceptPolicy] = useState(false);

  const handleFacebookLoginSuccess = (response: any) => {
    let variables: any = {
      user_type: isParent ? "father" : "foundation",
      email: response.email,
      provider_id: response.id,
      provider_type: "FACEBOOK",
    };
    if (!isParent) variables["name"] = response.name;
    if (parent) {
      variables["first_name"] = response.name.split(" ")[0];
      variables["last_name"] = response.name.split(" ")[1];
    }
    socialRegister({
      variables,
      onCompleted(data) {
        //log the user in
        userVar(data.registerSocial.user);
        localStorage.setItem("user", JSON.stringify(data.registerSocial.user));
        localStorage.setItem(
          "token",
          JSON.stringify(data.registerSocial.token)
        );
        redirectedAfterLogin(true);
        router.push("/");
      },
      onError(error) {
        if (error.graphQLErrors[0]?.extensions.category == "validation") {
          toast.error(t("existingAccount"), {
            toastId: "existing",
          });
        } else {
          toast.error(t("errorOccured"));
        }
      },
    });
  };
  const responseGoogle = (response: any) => {
    const user = parseJwt(response.credential);
    socialRegister({
      variables: {
        user_type: isParent ? "father" : "foundation",
        name: user.name,
        email: user.email,
        provider_id: user.sub,
        provider_type: "GOOGLE",
      },
      onCompleted(data) {
        //log the user in
        userVar(data.registerSocial.user);
        localStorage.setItem("user", JSON.stringify(data.registerSocial.user));
        localStorage.setItem(
          "token",
          JSON.stringify(data.registerSocial.token)
        );
        redirectedAfterLogin(true);
        router.push("/");
      },
      onError(error) {
        setIsUserTypeModalOpen(false);
        if (error.graphQLErrors[0]?.extensions.category == "validation") {
          toast.error(t("existingAccount"), {
            toastId: "existing",
          });
        } else {
          toast.error(t("errorOccured"));
        }
      },
    });
  };
  const onSubmit: SubmitHandler<Data> = (data) => {
    let variables: any = {};
    if (!acceptPolicy) {
      return toast.error(t2("acceptPolicyError"));
    }
    if (userType == "foundation") {
      variables = { ...data };
      delete variables["first_name"];
      delete variables["last_name"];
    } else {
      variables = { ...data };
      delete variables["name"];
    }

    registerUser({
      variables,
      onCompleted() {
        toast.success(t2("createdMessage"));
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      },
      onError(error) {
        console.log(error.graphQLErrors);
      },
    });
  };
  const [isUserTypeModalOpen, setIsUserTypeModalOpen] = useState(false);
  const [socialMethod, setSocialMethod] = useState("");
  const [isParent, setIsParent] = useState(true);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? " أحييني | صنع حساب"
            : "Ahyini | Inscription"}
        </title>
        <meta
          name="description"
          content={
            router.locale === "ar"
              ? "إقرأ عن رؤيتنا والفريق وراء أحييني"
              : "Découvrir la vision et l'équipe derrière Ahyini"
          }
        />
      </Head>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.formAndElements}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element2}`} />
          <div className={`${styles.element} ${styles.element3}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <main className={`${styles.formWrapper}`}>
            <h1
              className={styles.heading}
              style={{ marginTop: "0", marginBottom: "30px" }}
            >
              {t2("heading")}!
            </h1>
            <form
              onSubmit={(e) => {
                clearErrors();
                handleSubmit(onSubmit)(e);
              }}
            >
              <p className={styles.radioLabel}>{t2("form.userType")} : </p>
              <RadioButtons
                control={control}
                field="user_type"
                register={register}
                options={[
                  {
                    id: t2("form.parent"),
                    name: "user_type",
                    value: "father",
                    checked: isParent,
                  },
                  {
                    id: t2("form.foundation"),
                    name: "user_type",
                    value: "foundation",
                    checked: !isParent,
                  },
                ]}
              />
              {userType == "father" ? (
                <div className={styles.twoColumns}>
                  <TextInput
                    labelText={t2("form.firstname")}
                    label="first_name"
                    register={register}
                    error={errors.first_name}
                  ></TextInput>
                  <TextInput
                    labelText={t2("form.lastname")}
                    label="last_name"
                    register={register}
                    error={errors.last_name}
                  ></TextInput>
                </div>
              ) : (
                <TextInput
                  labelText={t2("form.name")}
                  label="name"
                  register={register}
                  error={errors.name}
                ></TextInput>
              )}
              <TextInput
                labelText={t2("form.email")}
                label="email"
                register={register}
                error={errors.email}
              ></TextInput>
              <TextInput
                labelText={t2("form.phone")}
                label="phone"
                register={register}
                error={errors.phone}
              ></TextInput>
              <TextInput
                labelText={t2("form.password")}
                label="password"
                register={register}
                type="password"
                error={errors.password}
              ></TextInput>
              <TextInput
                labelText={t2("form.password_confirm")}
                label="password_confirmation"
                register={register}
                type="password"
              ></TextInput>

              <div className={styles.acceptPolicy}>
                <label htmlFor="accept">
                  <input
                    onChange={(e) => setAcceptPolicy(e.target.checked)}
                    type="checkbox"
                    name="accept"
                    id="accept"
                  />
                  <span className={styles.checkMark}></span>

                  {t2("form.accept")}
                  <Link href="#">{t2("form.policy")}</Link>
                </label>
              </div>
              <button className="btn" disabled={loading}>
                {t("button.validate")}
              </button>
              <p className={styles.divider}>
                <span>————————————————————————</span>
                {t2("form.or")}
                <span>————————————————————————</span>
              </p>
              <button
                type="button"
                className={`btn ${styles.social} `}
                onClick={() => {
                  setSocialMethod("Facebook");
                  setIsUserTypeModalOpen(true);
                }}
                disabled={socialRegisterLoading}
              >
                <span className={styles.icon}>
                  <Image src={fbLogo} objectFit="scale-down" alt="fb"></Image>
                </span>
                {t2("form.facebook")}
              </button>
              {/* google login */}

              <button
                type="button"
                className={`btn ${styles.social}`}
                onClick={() => {
                  setSocialMethod("Google");
                  setIsUserTypeModalOpen(true);
                }}
              >
                <span className={styles.icon}>
                  <Image
                    src={googleLogo}
                    objectFit="scale-down"
                    alt="google"
                  ></Image>
                </span>
                {t2("form.google")}
              </button>
            </form>
            <Link href="/login">
              <p className={styles.login}> {t2("form.signin")}</p>
            </Link>
            <Modal
              isOpen={isUserTypeModalOpen}
              onRequestClose={() => setIsUserTypeModalOpen(false)}
              contentLabel="userType Modal"
              className={"modal"}
              shouldFocusAfterRender={false}
              shouldCloseOnOverlayClick={true}
              style={{
                overlay: {
                  background: "rgba(0, 0, 0, 0.15)",
                  zIndex: 2,
                },
                content: {
                  width: "clamp(0px, 60%, 450px)",
                  padding: 0,
                },
              }}
            >
              <div className={styles.userTypeModal}>
                <h1>{t2("form.userType")} : </h1>
                <div className={styles.choices}>
                  <label htmlFor="father">
                    {t2("form.parent")}
                    <input
                      onChange={() => setIsParent(true)}
                      type="radio"
                      id={"father"}
                      name={"userType"}
                      value={"father"}
                      checked={isParent}
                    />
                  </label>
                  <label htmlFor="foundation">
                    {t2("form.foundation")}
                    <input
                      onChange={() => setIsParent(false)}
                      type="radio"
                      id={"foundation"}
                      name={"userType"}
                      value={"foundation"}
                      checked={!isParent}
                    />
                  </label>
                </div>
                {socialMethod === "Facebook" ? (
                  <FacebookLogin
                    appId={process.env.FB_APP_ID || ""}
                    fields={"name,email,picture"}
                    onSuccess={(_response) => {}}
                    onFail={(_error) => {
                      setIsUserTypeModalOpen(false);
                      toast.error(t("errorOccured"));
                    }}
                    onProfileSuccess={(response) => {
                      setIsUserTypeModalOpen(false);
                      handleFacebookLoginSuccess(response);
                    }}
                    render={({ onClick }) => (
                      <button
                        type="button"
                        className={`${styles.btn} ${styles.social} ${
                          socialRegisterLoading ? styles.disabled : ""
                        }`}
                        onClick={onClick}
                        disabled={socialRegisterLoading}
                      >
                        <span className={styles.icon}>
                          <Image
                            src={fbLogo}
                            objectFit="scale-down"
                            alt="fb"
                          ></Image>
                        </span>
                        {t("button.continue")}
                      </button>
                    )}
                  />
                ) : (
                  <GoogleLogin
                    onSuccess={responseGoogle}
                    onError={() => {
                      toast.error(t("errorOccured"));
                    }}
                  />
                )}
              </div>
            </Modal>
          </main>
        </div>
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "register"])),
    },
  };
}
export default Register;
