import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation } from "@apollo/client";
import FacebookLogin from "@greatsumini/react-facebook-login";
import { GoogleLogin } from "@react-oauth/google";
import TextInput from "../components/TextInput";
import { LOGIN, LOGIN_SOCIAL } from "../graphql/mutations/auth";
import { parseJwt } from "../helpers";
import { Data } from "../helpers/interfaces";
import { redirectedAfterLogin, userVar } from "../lib/apolloVars";
import fbIcon from "../public/img/FB-colored.png";
import styles from "../styles/Login.module.scss";

const Login = () => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("login");
  const { register, handleSubmit } = useForm<Data>();
  const [login, { loading, error }] = useMutation(LOGIN);
  const [loginSocial, { loading: socialLoginLoading }] =
    useMutation(LOGIN_SOCIAL);
  const router = useRouter();

  const onSubmit: SubmitHandler<Data> = (data) => {
    login({
      variables: {
        ...data,
      },
      onCompleted(data) {
        userVar(data.login.user);
        localStorage.setItem("user", JSON.stringify(data.login.user));
        localStorage.setItem("token", JSON.stringify(data.login.token));
        redirectedAfterLogin(true);
        router.push("/");
      },
      onError(_error) {
        console.log(_error);
      },
    });
  };
  const handleFacebookLoginSuccess = (response: any) => {
    loginSocial({
      variables: {
        identifier: response.email,
        provider_id: response.id,
        provider_type: "FACEBOOK",
      },
      onCompleted(data) {
        //log the user in
        userVar(data.loginSocial.user);
        localStorage.setItem("user", JSON.stringify(data.loginSocial.user));
        localStorage.setItem("token", JSON.stringify(data.loginSocial.token));
        redirectedAfterLogin(true);
        router.push("/");
      },
      onError(_error) {},
    });
  };
  const responseGoogle = (response: any) => {
    const user = parseJwt(response.credential);
    loginSocial({
      variables: {
        identifier: user.email,
        provider_id: user.sub,
        provider_type: "GOOGLE",
      },
      onCompleted(data) {
        //log the user in
        userVar(data.loginSocial.user);
        localStorage.setItem("user", JSON.stringify(data.loginSocial.user));
        localStorage.setItem("token", JSON.stringify(data.loginSocial.token));
        redirectedAfterLogin(true);
        router.push("/");
      },
      onError(_error) {},
    });
  };

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? " أحييني |  تسجيل الدخول"
            : "Ahyini | Connexion"}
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

      <div className={styles.wrapper}>
        <div className={styles.formAndElements}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className={styles.heading}>{t2("account")} </h1>
            <TextInput
              labelText={t2("form.username")}
              label="identifier"
              register={register}
            ></TextInput>
            <TextInput
              labelText={t2("form.password")}
              type="password"
              label="password"
              register={register}
            ></TextInput>
            <Link href="/forgetPassword">
              <p className={styles.forgetPw}>{t2("form.forgotPassword")}</p>
            </Link>
            <button disabled={loading} className="btn">
              {t2("form.login")}
            </button>
            <div className={styles.socialLogin}>
              <p>{t2("continueWith")} :</p>
              <div className={styles.methods}>
                <FacebookLogin
                  appId={process.env.FB_APP_ID || ""}
                  fields={"name,email,picture"}
                  onSuccess={(_response) => {}}
                  onFail={(_error) => {
                    toast.error(t("errorOccured"));
                  }}
                  onProfileSuccess={(response) => {
                    handleFacebookLoginSuccess(response);
                  }}
                  render={({ onClick }) => (
                    <button
                      type="button"
                      className={`
                   ${socialLoginLoading ? styles.disabled : ""}`}
                      onClick={onClick}
                      disabled={socialLoginLoading}
                    >
                      <span>
                        <Image
                          src={fbIcon}
                          layout="fill"
                          objectFit="contain"
                          alt="fb"
                        ></Image>
                      </span>
                    </button>
                  )}
                />
                <GoogleLogin
                  shape="circle"
                  type="icon"
                  onSuccess={responseGoogle}
                  size="large"
                  onError={() => {
                    toast.error(t("errorOccured"));
                  }}
                />
              </div>
            </div>
            <Link href="/register">
              <p className={styles.register}> {t2("signup")}</p>
            </Link>
          </form>
        </div>
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "login"])),
    },
  };
}
export default Login;
