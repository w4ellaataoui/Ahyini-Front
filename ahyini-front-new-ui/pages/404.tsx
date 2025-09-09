import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import notFound from "../public/img/not-found.png";
export default function NotFoundPage() {
  const { t } = useTranslation("common");

  return (
    <>
      <Head>
        <title>Page introuvable</title>
      </Head>
      <div className="container">
        <h1 className="pageNotFound"> {t("pageNotFound")} </h1>
        <div className="notFoundImg">
          <Image src={notFound} objectFit="cover" layout="fill"></Image>
        </div>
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
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
