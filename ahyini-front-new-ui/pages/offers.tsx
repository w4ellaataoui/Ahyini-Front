import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import OfferList from "../components/OfferList";
import { GET_USER_OFFERS } from "../graphql/queries/offers";
import { userVar } from "../lib/apolloVars";
import spinner from "../public/img/spinner.gif";
//we r only using this for the page wrapper
import styles from "../styles/Profile.module.scss";

const Offers = () => {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const { t } = useTranslation("common");
  const { data, loading } = useQuery(GET_USER_OFFERS);

  useEffect(() => {
    if (router.query.restricted)
      toast.info(t("restrictedClickAlert"), {
        toastId: "restrictedMsg",
      });
  }, [router.query]);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? "عروض | أحييني" : "Offres | Ahyini"}
        </title>
      </Head>
      <div className={`container ${styles.wrapper}`}>
        {user && user["user_type"] == "father" ? (
          <h1
            className="heading--simple"
            style={{ marginTop: "0", marginBottom: "85px" }}
          >
            {t("parentOffers")}
          </h1>
        ) : (
          <h1
            className="heading--simple"
            style={{ marginTop: "0", marginBottom: "85px" }}
          >
            {t("foundationOffers")}
          </h1>
        )}
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <OfferList offers={data?.userOffers}></OfferList>
        )}
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
export default Offers;
