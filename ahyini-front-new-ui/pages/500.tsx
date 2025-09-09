import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import errorImg from "../public/img/500.png";
export default function InternalErrorPage() {
  const { t } = useTranslation("common");

  return (
    <>
      <Head>
        <title>Une erreur est survenue</title>
      </Head>
      <div className="container">
        <div className="notFoundImg">
          <Image src={errorImg} objectFit="cover" layout="fill"></Image>
        </div>
        <h1 className="pageNotFound"> {t("internalError")} </h1>
        <a
          href="https://storyset.com/web"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          Web illustrations by Storyset
        </a>
      </div>
    </>
  );
}
export async function getStaticProps({ locale = "fr" }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
