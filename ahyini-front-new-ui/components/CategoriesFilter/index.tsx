import Link from "next/link";
import { useRouter } from "next/router";
import React, { useRef } from "react";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./CategoriesFilter.module.scss";

const CategoriesFilter = ({
  categories,
  query,
  setCategory,
  activeCategory,
}: {
  categories: any;
  query?: string;
  setCategory?: React.Dispatch<React.SetStateAction<string>>;
  activeCategory?: string;
}) => {
  const router = useRouter();
  const getCategoryLink = (category: any) => {
    //if this props exist this component acts like a category changer rather than a link
    if (setCategory) return "#";
    if (router.pathname.includes("quiz")) {
      return router.query.category == category.id
        ? `/quiz`
        : `/quiz?category=${category.id}`;
    }
    if (router.pathname.includes("cartoons")) {
      return router.query.category == category.id
        ? `/cartoons/category/all`
        : `/cartoons/category/${category.id}`;
    }
    if (router.pathname.includes("videos")) {
      return router.query.category == category.id
        ? `/videos?query=${query || ""}`
        : `/videos?category=${category.id || ""}&query=${query || ""}`;
    }
    return "#";
  };
  const categoryClickHandler = (category: any) => {
    if (setCategory) setCategory(category.id);
    else return;
  };
  const swiperRef = useRef<any>();

  return (
    <>
      <Swiper
        style={{
          //@ts-ignore
          "--swiper-navigation-color": "black",
          "--swiper-navigation-size": "20px",
        }}
        dir={router.locale === "ar" ? "rtl" : "ltr"}
        slidesPerView={"auto"}
        navigation={true}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Navigation]}
        className={`mySwiper ${styles.wrapper}`}
      >
        {categories.map((category: any) => (
          <SwiperSlide className={styles.categorySlide} key={category.id}>
            <Link href={getCategoryLink(category)} key={category.id}>
              <button
                onClick={() => categoryClickHandler(category)}
                className={`btn ${styles.categoryBtn} ${
                  router.query.category == category.id ||
                  //if there is no category in the url and its the "tout" button set it to active
                  (!category.id && !router.query.category && !activeCategory) ||
                  activeCategory == category.id
                    ? styles.active
                    : ""
                }`}
              >
                {category.name}
              </button>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};
export default CategoriesFilter;
