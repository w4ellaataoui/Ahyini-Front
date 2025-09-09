import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import Dashboard from "../components/Dashboard";
import styles from "../styles/Parent.module.scss";

const Etablissement = () => {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>
          {router.locale === "fr"
            ? `Espace Etablissement | Ahyini`
            : ` فضاء المؤسسة | أحييني`}
        </title>
      </Head>
      <div className={styles.container}>
        <Dashboard></Dashboard>
      </div>
    </>
  );
};
export default Etablissement;
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "parent"])),
    },
  };
}
