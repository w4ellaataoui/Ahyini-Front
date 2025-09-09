import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { toast } from "react-toastify";
import ReactTooltip from "react-tooltip";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { useQuery, useReactiveVar } from "@apollo/client";
import Item from "../../components/List/Item";
import { GET_CATEGORIZED_CARTOONS } from "../../graphql/queries/videos";
import { userVar } from "../../lib/apolloVars";
import spinner from "../../public/img/spinner.gif";
import styles from "../../styles/Cartoons.module.scss";

const Cartoons = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const user = useReactiveVar(userVar);

  const { loading, data: cartoonsData } = useQuery(GET_CATEGORIZED_CARTOONS, {
    variables: { first: 6, page: 0 },
  });
  const handleVideoClick = (video: any) => {
    if (video.restricted) {
      if (user) {
        return router.push({
          pathname: `/offers`,
          query: {
            restricted: true,
          },
        });
      } else {
        toast.info(t("restrictedClickAlert"));
        return router.push("/guest");
      }
    } else {
      router.push(`/videos/${video.id}`);
    }
  };
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `صور متحركة | أحييني` : `Cartoons | Ahyini`}
        </title>
      </Head>
      <div className={`container ${styles.wrapper}`}>
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <>
            {cartoonsData?.cartoonCategories.length == 0 && (
              <p className="noData">{t("noVideos")} </p>
            )}

            {cartoonsData?.cartoonCategories?.map((category: any) => (
              <>
                <h1 className="heading--content">
                  <div className="headingIcon">
                    <Image
                      src={category.image}
                      layout="fill"
                      objectFit="contain"
                    ></Image>
                  </div>
                  {category.name}
                </h1>
                <div className={styles.slidesWrapper}>
                  <div
                    id={`next-${category.id}`}
                    className="swiper-button-next"
                  ></div>
                  <div
                    id={`prev-${category.id}`}
                    className="swiper-button-prev"
                  ></div>

                  <Swiper
                    style={{
                      //@ts-ignore
                      "--swiper-navigation-color": "black",
                    }}
                    dir={router.locale === "ar" ? "rtl" : "ltr"}
                    slidesPerView={"auto"}
                    spaceBetween={35}
                    navigation={{
                      enabled: true,
                      nextEl: `#next-${category.id}`,
                      prevEl: `#prev-${category.id}`,
                    }}
                    centerInsufficientSlides
                    //setting loop to true duplicate data if its less than 6 items
                    //loop
                    pagination={{
                      clickable: true,
                    }}
                    modules={[Navigation]}
                    className="mySwiper"
                  >
                    {[...category.videos, ...category.videos].map(
                      (video: any) => (
                        <SwiperSlide
                          key={video.id}
                          onClick={() => handleVideoClick(video)}
                          className={`${styles.videoSlide} `}
                        >
                          <Item item={video}></Item>
                        </SwiperSlide>
                      )
                    )}
                  </Swiper>
                </div>

                {category.videos.length > 0 && (
                  <Link href={`/cartoons/category/${category.id}`}>
                    <a>
                      <button className="btn">{t("button.seeAll")}</button>
                    </a>
                  </Link>
                )}
              </>
            ))}
            <ReactTooltip
              backgroundColor="#1590b0"
              textColor="white"
              className="tooltip"
            />
          </>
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
export default Cartoons;
