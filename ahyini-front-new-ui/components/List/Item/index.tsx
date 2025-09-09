import { useTranslation } from "next-i18next";
import Image from "next/image";
import React from "react";
import ReactRating from "react-rating-stars-component";
import emptyStar from "../../../public/img/empty-star.png";
import halfStar from "../../../public/img/half-star.png";
import lockIcon from "../../../public/img/lock.png";
import playButton from "../../../public/img/play-btn.png";
import fullStar from "../../../public/img/star.png";
import styles from "../Item/Item.module.scss";
const Item = ({ item, onClick }: { item: any; onClick?: any }) => {
  const { t } = useTranslation("common");
  const getItemClasses = () => {
    switch (item.__typename) {
      case "Video":
        return `${styles.video} ${item.restricted ? styles.restricted : ""}`;
      case "Coloring":
        return `${styles.item} ${item.restricted ? styles.restricted : ""} ${
          styles.coloring
        }`;
      case "Cartoon":
        return `${styles.item} ${item.restricted ? styles.restricted : ""} ${
          styles.cartoon
        }`;
      case "Quiz":
        return `${styles.item} ${item.restricted ? styles.restricted : ""} ${
          styles.quiz
        }`;
      case "Game":
        return `${styles.item} ${item.restricted ? styles.restricted : ""} ${
          styles.game
        }`;
      default:
        return "#";
    }
  };
  return (
    <div onClick={() => onClick && onClick(item)} className={getItemClasses()}>
      <div className={styles.thumbnail}>
        <Image
          alt=""
          src={item.img_before || item.thumbnail || item.image || ""}
          layout="fill"
          objectFit={
            ["Cartoon", "Video"].includes(item.__typename) ? "cover" : "fill"
          }
        ></Image>
        {item.__typename == "Video" && (
          <div className={styles.playButton}>
            <Image
              src={playButton}
              layout="fill"
              objectFit="contain"
              alt="partner"
            ></Image>
          </div>
        )}
      </div>
      <div className={styles.lock}>
        <Image
          src={lockIcon}
          layout="fill"
          objectFit="contain"
          alt={`lock ${item.id}`}
        ></Image>
      </div>

      {item.__typename === "Coloring" && !item.restricted && (
        <div className={styles.coloredImg}>
          <Image alt="" src={item.img_after} layout="fill"></Image>
        </div>
      )}
      {item.__typename === "Quiz" && (
        <div className={styles.Quizinfos}>
          <p className={styles.name}> {item.title} </p>
          <p className={styles.description}>
            {item.description
              ? item.description.length > 64
                ? item.description.substring(0, 64) + ".."
                : item.description
              : ""}
          </p>
        </div>
      )}

      {item.__typename === "Video" && (
        <>
          <div className={styles.videoInfos}>
            <p
              className={styles.name}
              data-tip={item.title.length > 42 ? item.title : ""}
            >
              {item.title.length > 42
                ? item.title.substring(0, 42) + ".."
                : item.title}
            </p>
            <p className={styles.description}>
              {item.description
                ? item.description.length > 64
                  ? item.description.substring(0, 64) + ".."
                  : item.description
                : ""}
            </p>
            <p className={styles.stats}>
              <span>{` ${item.views_count} ${t("view")}`}</span>
              <span
                data-tip={`${t("rating")}: ${Number(item.rate)?.toFixed(1)}/5`}
              >
                <ReactRating
                  count={5}
                  value={item.rate}
                  classNames={styles.starsWrapper}
                  size={24}
                  edit={false}
                  isHalf={true}
                  filledIcon={
                    <Image alt="" src={fullStar} width={15} height={15}></Image>
                  }
                  halfIcon={
                    <Image alt="" src={halfStar} width={15} height={15}></Image>
                  }
                  emptyIcon={
                    <Image
                      alt=""
                      src={emptyStar}
                      width={15}
                      height={15}
                    ></Image>
                  }
                />
              </span>
            </p>
          </div>
        </>
      )}
    </div>
  );
};
export default Item;
