import Image from "next/image";
import React from "react";
import { ApolloError } from "@apollo/client";
import { OfferType } from "../../helpers/interfaces";
import spinner from "../../public/img/spinner.gif";
import Offer from "../Offer";
import styles from "./OfferList.module.scss";

const OfferList = ({
  offers,
}: {
  offers: OfferType[];
}) => {
  return (
    <div className={styles.list}>
       { offers?.map((offer: OfferType) => (
          <Offer key={offer.id} offer={offer}></Offer>
        ))}
    </div>
  );
};
export default OfferList;
