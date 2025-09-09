import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import { EventType } from "../../helpers/interfaces";
import competitionPlaceholderImg from "../../public/img/competetion-placeholder.jpg";
import eventPlaceholderImg from "../../public/img/event-placeholder.png";
import { DoubleArrowsRight } from "../svg";
import styles from "./Event.module.scss";

const Event = ({ event }: { event: EventType }) => {
  const { t } = useTranslation("common");

  const router = useRouter();

  return (
    <div className={styles.event}>
      <h2 className="heading--small">{event.title}</h2>
      <div className={styles.thumbnail}>
        <Image
          src={
            event.image ||
            (router.pathname.includes("event")
              ? eventPlaceholderImg
              : competitionPlaceholderImg)
          }
          layout="fill"
          objectFit="fill"
          alt="thumbnail"
        ></Image>
      </div>
      <div className={styles.info}>
        <h2 className="heading--small">{event.title}</h2>
        <p className={styles.date}>
          {new Date(event.start_at.replace(/-/g, "/")).toLocaleDateString(
            "en-GB"
          )}
        </p>
        <p className={styles.description}>
          {event.description.length < 400
            ? event.description
            : event.description.substring(0, 400) + "..."}
        </p>
        <Link
          href={
            router.pathname.includes("evenement")
              ? `/evenements/${event.id}`
              : `/competitions/${event.id}`
          }
        >
          <button className="btn">
            {t("button.seeMore")}
            <span
              className="arrow"
              style={
                router.locale === "ar" ? { left: "10%", right: "auto" } : {}
              }
            >
              <DoubleArrowsRight></DoubleArrowsRight>
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};
export default Event;
