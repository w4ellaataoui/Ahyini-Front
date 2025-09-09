import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { ApolloClient, useQuery } from "@apollo/client";
import ContactForm from "../components/ContactForm";
import { GET_NEWS, GET_PARTNERS, GET_TEAM } from "../graphql/queries/aboutPage";
import { addApolloState, initializeApollo } from "../lib/apolloClient";
import carthageLand from "../public/img/CarthageLand.png";
import bell from "../public/img/icone nouveauté.png";
import handshake from "../public/img/icone partenaires.png";
import puzzle from "../public/img/icone team.png";
import books from "../public/img/reading-open-book.png";
import spinner from "../public/img/spinner.gif";
import styles from "../styles/About.module.scss";

const About = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("about");

  const { loading, data: partnersData } = useQuery(GET_PARTNERS, {
    variables: { first: 6, page: 0 },
  });
  const { data: teamData } = useQuery(GET_TEAM);
  const { data: newsData } = useQuery(GET_NEWS);
  //remove first team member
  let shiftedTeam = teamData ? [...teamData?.teams].slice(1) : [];
  const makeCarouselSlidesSquared = () => {
    const carouselSlides = Array.from(
      document.querySelectorAll<HTMLElement>(`.swiper-slide`)
    );
    carouselSlides.forEach((slide) => {
      slide.style.height = `${slide.style.width}`;
    });
  };

  useEffect(() => {
    window.addEventListener("resize", makeCarouselSlidesSquared);
    makeCarouselSlidesSquared();
    return () => {
      window.removeEventListener("resize", makeCarouselSlidesSquared);
    };
  }, []);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? "إقرأ عن أحييني" : "À Propos Ahyini"}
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
      <main>
        <div className={styles.content}>
          <div className={`container ${styles.introductionContainer}`}>
            <div className={`${styles.introduction}`}>
              <h1 className={styles.aboutTitle}>{t2("intro")}</h1>
              <p>{t2("about")}</p>
            </div>
          </div>
        </div>
        {/* news section */}
        <section>
          <div className="container">
            {newsData ? (
              <>
                <div className={`headingIcon ${styles.bell}`}>
                  <Image src={bell} alt="news" layout="fill"></Image>
                </div>
                <h1 className={styles.newsTitle}>{t2("news")}</h1>
                <div className={styles.news}>
                  <Swiper
                    style={{
                      //@ts-ignore
                      "--swiper-navigation-color": "black",
                      "--swiper-navigation-size": "20px",
                      paddingLeft: "30px",
                      paddingRight: "30px",
                    }}
                    dir={router.locale === "ar" ? "rtl" : "ltr"}
                    spaceBetween={15}
                    navigation={true}
                    // width
                    centerInsufficientSlides
                    pagination={{
                      clickable: true,
                    }}
                    autoplay
                    breakpoints={{
                      650: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                      },
                      768: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                      },
                      1024: {
                        slidesPerView: 4,
                        spaceBetween: 30,
                      },
                    }}
                    modules={[Navigation, Autoplay]}
                    className="mySwiper"
                  >
                    {/* spinners to be removed coz its ssr */}
                    {loading
                      ? Array.from(Array(4).keys()).map((i) => (
                          <SwiperSlide key={i} style={{ cursor: "pointer" }}>
                            <div className={styles.spinner}>
                              <Image
                                height={100}
                                width={100}
                                src={spinner}
                                alt="spinner"
                              ></Image>
                            </div>
                          </SwiperSlide>
                        ))
                      : newsData?.novels &&
                        newsData?.novels?.map((post: any) => (
                          <SwiperSlide
                            key={post.id}
                            className={styles.imageWrapper}
                          >
                            <Link href={post.permalink || "#"}>
                              <a target={"_blank"} rel="noreferrer">
                                <Image
                                  unoptimized={true}
                                  src={post.src}
                                  layout="fill"
                                  objectFit="fill"
                                  alt="news"
                                ></Image>
                              </a>
                            </Link>
                          </SwiperSlide>
                        ))}
                  </Swiper>

                  {newsData.novels.length == 0 && (
                    <p className={styles.noData}> {t("noNews")} </p>
                  )}
                </div>
              </>
            ) : null}
          </div>
        </section>
        <section id={styles.partners}>
          <div className="container">
            {partnersData ? (
              <>
                <h1 className="heading--content" id={styles.partnersHeading}>
                  <div className="headingIcon" id={styles.hands}>
                    <Image src={handshake} alt="partners" layout="fill"></Image>
                  </div>
                  {t2("partners")}
                </h1>
                <div className={styles.partners}>
                  <Swiper
                    style={{
                      //@ts-ignore
                      "--swiper-navigation-color": "black",
                      "--swiper-navigation-size": "20px",
                      paddingLeft: "30px",
                      paddingRight: "30px",
                    }}
                    dir={router.locale === "ar" ? "rtl" : "ltr"}
                    slidesPerView={1}
                    spaceBetween={15}
                    navigation={true}
                    centerInsufficientSlides
                    //setting loop to true duplicate data if its less than 6 items
                    //loop
                    pagination={{
                      clickable: true,
                    }}
                    breakpoints={{
                      650: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                      },
                      768: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                      },
                      1024: {
                        slidesPerView: 6,
                        spaceBetween: 40,
                      },
                    }}
                    modules={[Navigation]}
                    className="mySwiper"
                  >
                    {loading
                      ? Array.from(Array(6).keys()).map((i) => (
                          <SwiperSlide key={i}>
                            <div className={styles.spinner}>
                              <Image
                                height={100}
                                width={100}
                                src={spinner}
                                alt="spinner"
                              ></Image>
                            </div>
                          </SwiperSlide>
                        ))
                      : partnersData?.partners?.data?.map((partner: any) => (
                          <SwiperSlide
                            key={partner.id}
                            className={styles["imageWrapper--round"]}
                          >
                            <Image
                              src={partner.image || carthageLand}
                              layout="fill"
                              objectFit="cover"
                              alt="partner"
                            ></Image>
                          </SwiperSlide>
                        ))}
                  </Swiper>
                </div>
              </>
            ) : null}
          </div>
        </section>
        <ContactForm />
      </main>
    </>
  );
};

export async function getServerSideProps({ locale }: { locale: any }) {
  const client: ApolloClient<any> = initializeApollo(null, locale);
  try {
    await client.query({
      query: GET_TEAM,
    });
    await client.query({
      query: GET_PARTNERS,
      variables: { first: 6, page: 0 },
    });
    await client.query({
      query: GET_NEWS,
    });
  } catch {
    console.log("error");
  }
  return addApolloState(client, {
    props: {
      ...(await serverSideTranslations(locale, ["common", "about"])),
    },
  });
}

export default About;
