import { useQuery } from "@apollo/client";
import styles from "./HomeVideosTeaser.module.scss";
import { GET_VIDEOS } from "../../graphql/queries/videos";
import Image from "next/image";
import ReactRating from "react-rating-stars-component";
import PlayButtonImg from "../../public/img/play-btn.png";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

const HomeVideosTeaser = () => {
  const { t } = useTranslation("common");

  const router = useRouter();

  const { loading, data } = useQuery(GET_VIDEOS, {
    variables: {
      first: 6,
      orderBy: [{ column: "CREATED_AT", order: "DESC" }],
    },
  });

  const handlePress = () => {
    router.push("videos");
  };
  return (
    <div className="bg-white">
      <div className={`container ${styles.container}`}>
        <h1 className={styles.title}>{t("otherVideos")}</h1>
        <div className={styles.inner}>
          {loading ? (
            "Loading"
          ) : (
            <>
              {data &&
                data.videos &&
                data.videos.data.map((v: any, index: number) => (
                  <Item key={index} {...v} />
                ))}
            </>
          )}
        </div>
        <div className={styles.buttonContainer}>
          <button onClick={handlePress}>{t("button.seeAll")}</button>
        </div>
      </div>
    </div>
  );
};

export default HomeVideosTeaser;

const Item = ({
  id,
  thumbnail,
  rate,
  title,
  views_count,
  description,
}: any) => {
  const router = useRouter();

  const handleVideoClick = () => {
    router.push(`/videos/${id}`);
  };

  return (
    <div className={styles.imgContainer} onClick={handleVideoClick}>
      <div className={styles.playButton}>
        <Image src={PlayButtonImg} alt="playbutton" />
      </div>
      <Image
        style={{
          borderRadius: "10px",
        }}
        alt="video"
        layout="fill"
        objectFit="cover"
        objectPosition="center"
        src={thumbnail}
      />
      <div className={styles.hovered}>
        <div className={styles.imgContainer}>
          <Image
            alt="video"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            src={thumbnail}
          />
        </div>
        <div className={styles.txt}>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className={styles.rating}>
            <p>{views_count} views</p>
            <ReactRating
              count={5}
              value={parseInt(rate)}
              classNames={styles.starsWrapper}
              size={12}
              edit={false}
              isHalf={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
