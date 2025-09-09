import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";
import { ApolloClient, useQuery } from "@apollo/client";
import OfferList from "../components/OfferList";
import { GET_OFFERS } from "../graphql/queries/offers";
import { addApolloState, initializeApollo } from "../lib/apolloClient";
import one from "../public/img/1.png";
import two from "../public/img/2.png";
import three from "../public/img/3.png";
import four from "../public/img/4.png";
import five from "../public/img/5.png";
import six from "../public/img/6.png";
import books from "../public/img/book-with-glasses-education.png";
import building from "../public/img/building.png";
import house from "../public/img/house.png";
import styles from "../styles/Guest.module.scss";

const Guest = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("guest");
  const { data, loading } = useQuery(GET_OFFERS);
  const fatherOffers = data?.offers.father || [];
  const foundationOffers = data?.offers.foundation || [];
  const numbers = [one, two, three, four, five, six];
  const colors = [
    "#FF9626",
    "#F05C38",
    "#5BC2E4",
    "#D65E98",
    "#5BC2E4",
    "#FF9626",
  ];
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar"
            ? "فضاء الزائر | أحييني"
            : "Espace Visiteur | Ahyini"}
        </title>
      </Head>
      <div className="page-wrapper">
        <div className="container">
          <main>
            <section className={styles.presentation}>
              <div className={styles.presentationWithIcons}>
                <div className="card-inner">
                  <h1 className={"txt-heading"}>{t2("presentation-header")}</h1>
                  <p className={styles.title}>{t2("orientationTitle")} </p>
                  <p>{t2("introduction")} </p>
                </div>
                <ul>
                  {t2("orientationPoints")
                    .split(",")
                    .map((point, i) => (
                      <li key={`orientation-${i}`}>
                        <div className={styles.number}>
                          <Image src={numbers[i]} alt={`${i + 1}`}></Image>
                        </div>
                        <span style={{ color: colors[i] }}>{point}</span>
                      </li>
                    ))}
                </ul>
              </div>
              <div className={`card-inner`}>
                <p className={styles.title}>{t2("rewardsTitle")} </p>
                <ul id={styles.rewards}>
                  {t2("rewardsPoints")
                    .split(",")
                    .map((point, i) => (
                      <li key={`reward-${i}`}>
                        <div className={styles.number}>
                          <Image src={numbers[i]} alt={`${i + 1}`}></Image>
                        </div>
                        <span style={{ color: colors[i] }}>{point}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </section>
            <section className={styles.offers}>
              <h1 className="heading--content" style={{ margin: "85px auto" }}>
                <div className="headingIcon">
                  <Image src={house} alt="parents" layout="fill"></Image>
                </div>
                {t("parentOffers")}
              </h1>

              {!loading && (
                <OfferList
                  offers={fatherOffers.concat(data?.offers.both || [])}
                ></OfferList>
              )}
              <h1 className="heading--content" style={{ margin: "85px auto" }}>
                <div className="headingIcon">
                  <Image
                    src={building}
                    alt="establishment"
                    layout="fill"
                  ></Image>
                </div>
                {t("foundationOffers")}
              </h1>
              {!loading && (
                <OfferList
                  offers={foundationOffers.concat(data?.offers.both || [])}
                ></OfferList>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: any }) {
  const client: ApolloClient<any> = initializeApollo(null, locale);
  await client.query({
    query: GET_OFFERS,
  });

  return addApolloState(client, {
    props: {
      ...(await serverSideTranslations(locale, ["common", "guest"])),
    },
  });
}

export default Guest;
