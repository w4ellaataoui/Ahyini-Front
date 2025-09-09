import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import Dashboard from "../components/Dashboard";
import styles from "../styles/Parent.module.scss";

const Parent = () => {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? ` فضاء الولي | أحييني`
            : `Espace Parent | Ahyini`}
        </title>
      </Head>
      <div className={styles.container}>
        <Dashboard></Dashboard>
      </div>
    </>
  );
};
export default Parent;
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "parent"])),
    },
  };
}
