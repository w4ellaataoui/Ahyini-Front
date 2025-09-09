import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import ReactRating from "react-rating-stars-component";
import { toast } from "react-toastify";
import ReactTooltip from "react-tooltip";
import videojs from "video.js"; // version 7
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import CategoriesFilter from "../../components/CategoriesFilter";
import List from "../../components/List";
import VideoJS from "../../components/VideoJS";
import { RATE_VIDEO } from "../../graphql/mutations/videos";
import { GET_VIDEO, GET_VIDEOS } from "../../graphql/queries/videos";
import { userVar } from "../../lib/apolloVars";
import emptyStar from "../../public/img/empty-star.png";
import halfStar from "../../public/img/half-star.png";
import spinner from "../../public/img/spinner.gif";
import fullStar from "../../public/img/star.png";
import styles from "../../styles/Videos.module.scss";

const Video = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("videos");
  const authenticated = useReactiveVar(userVar);
  const [query, setQuery] = useState("");
  const playerRef = React.useRef(null);
  const [category, setCategory] = useState("");
  const [createRate, { loading: rateloading }] = useMutation(RATE_VIDEO);
  const [videoId, setVideoId] = useState(router.query.id);
  const [connectedUserRating, setConnectedUserRating] = useState<any>(0);
  let queryVars: any = { first: 9 };
  const { data, loading } = useQuery(GET_VIDEO, {
    variables: {
      id: videoId,
    },
    onCompleted: (data) => {
      setConnectedUserRating(data.videoById.rating);
    },
  });
  if (category === "recent")
    queryVars["orderBy"] = [{ column: "CREATED_AT", order: "DESC" }];

  if (category === "cartoon") queryVars["type"] = "Cartoon";
  const { loading: videosLoading, data: videosData } = useQuery(GET_VIDEOS, {
    variables: queryVars,
  });
  const onVideoSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query) return;
    else {
      router.push(
        `/videos?category=${router.query.category || ""}&query=${query}`
      );
    }
  };
  const videosCategories = [
    {
      id: "",
      name: t2("all"),
    },
    {
      id: "recent",
      name: t2("recent"),
    },
    {
      id: "cartoon",
      name: t2("cartoon"),
    },
  ];
  const handleVideoClick = (item: any) => {
    if (item.restricted) {
      if (authenticated) {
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
      router.push(`/videos/${item.id}`);
    }
  };

  const videoJsOptions = {
    autoplay: true,
    controls: true,
    responsive: true,
    fluid: true,
    sources: [
      {
        src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        type: "application/x-mpegURL",
      },
    ],
  };

  const handlePlayerReady = (player: any) => {
    playerRef.current = player;
    //handle player events
    player.on("waiting", () => {
      videojs.log("player is waiting");
    });

    player.on("dispose", () => {
      videojs.log("player will dispose");
    });
  };
  const handleRatingChange = (rate: number | undefined) => {
    if (!authenticated) return toast.error(t("authRequired"));

    createRate({
      variables: { id: data?.videoById.id, rate: rate },
      onCompleted: (data) => {
        toast.success(data.createRate);
        setConnectedUserRating(rate);
      },
    });
  };
  useEffect(() => {
    setVideoId(router.query.id);
  }, [router.query.id]);
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `فيديوهات | أحييني` : `Videos | Ahyini`}
        </title>
      </Head>
      <main className={`container`}>
        <form onSubmit={onVideoSearch} className={styles.searchForm}>
          <input
            type="text"
            name="searchInput"
            id="searchInput"
            placeholder={t2("find")}
            onChange={(e) => {
              setQuery(e.target.value);
            }}
          />
          <button className="btn">{t("button.search")} </button>
        </form>
        <p className={styles.divider}></p>

        <div className={styles.contentWrapper}>
          <div className={styles.video}>
            {loading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <>
                {data && data.videoById ? (
                  <>
                    {data.videoById.restricted && (
                      <div className="restrictedContent">
                        <Link href={authenticated ? "/offers" : "/guest"}>
                          {t("restrictedContent")}
                        </Link>
                      </div>
                    )}
                    {!data.videoById.restricted && (
                      <>
                        <video controls autoPlay>
                          <source
                            src={data.videoById.hls || ""}
                            type="video/mp4"
                          />
                        </video>
                        <div className={styles.infos}>
                          <p className={styles.title}>
                            {data?.videoById.title}
                          </p>
                          <p className={styles.description}>
                            {data?.videoById.description}
                          </p>
                          <div className={styles.stats}>
                            <span>
                              {data?.videoById.views_count} {t("view")}
                            </span>
                            <span
                              className={styles.rating}
                              data-tip={
                                data?.videoById.rating !== 0
                                  ? `${t("rating")} : ${Number(
                                      data?.videoById.rate
                                    )?.toFixed(1)} / 5  
${t("yourRating")}: ${Number(connectedUserRating)?.toFixed(1)}/5`
                                  : `${authenticated ? "" : t("loginToRate")}`
                              }
                            >
                              <span>
                                <ReactRating
                                  classNames={styles.starsWrapper}
                                  onChange={handleRatingChange}
                                  count={5}
                                  value={data?.videoById.rating}
                                  size={24}
                                  edit={!rateloading}
                                  isHalf={true}
                                  filledIcon={
                                    <Image
                                      src={fullStar}
                                      width={15}
                                      height={15}
                                    ></Image>
                                  }
                                  halfIcon={
                                    <Image
                                      src={halfStar}
                                      width={15}
                                      height={15}
                                    ></Image>
                                  }
                                  emptyIcon={
                                    <Image
                                      src={emptyStar}
                                      width={15}
                                      height={15}
                                    ></Image>
                                  }
                                />
                              </span>
                              <ReactTooltip
                                backgroundColor="#1590b0"
                                textColor="white"
                                className="tooltip"
                              />
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <p className="noData"> {t("errorOccured")}</p>
                )}
              </>
            )}
          </div>
          <div className={styles.playNext}>
            <CategoriesFilter
              categories={videosCategories}
              setCategory={setCategory}
              activeCategory={category}
            ></CategoriesFilter>
            {videosLoading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <div className={styles.videosWrapper}>
                <List
                  data={videosData?.videos?.data}
                  onItemClick={handleVideoClick}
                  noDecoration={true}
                ></List>
              </div>
            )}

            <button
              className={`btn ${styles.seeAll}`}
              onClick={() => router.push(`/videos?category=${category}`)}
            >
              {t("button.seeAll")}
            </button>
          </div>
        </div>
      </main>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "videos"])),
    },
  };
}

export default Video;
