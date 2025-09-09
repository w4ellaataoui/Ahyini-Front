import { useTranslation } from "next-i18next";
import Image from "next/image";
import React from "react";
import { ApolloError } from "@apollo/client";
import { EventType } from "../../helpers/interfaces";
import spinner from "../../public/img/spinner.gif";
import Event from "../Event";
import styles from "./EventList.module.scss";

const EventList = ({
  events,
  loading,
  alternate = false,
}: {
  events: EventType[] | any;
  loading: boolean;
  alternate?: boolean;
}) => {
  return (
    <div className={`${alternate ? styles["list--alternate"] : styles.list} `}>
      {loading ? (
        <div className="spinner">
          <Image src={spinner} alt="spinner"></Image>
        </div>
      ) : (
        events?.map((event: any) => (
          <Event key={event.id} event={event}></Event>
        ))
      )}
    </div>
  );
};
export default EventList;
