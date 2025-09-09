import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React from "react";
import { toast } from "react-toastify";
import { useApolloClient, useMutation, useReactiveVar } from "@apollo/client";
import { ASSIGN_OFFER } from "../../graphql/mutations/offers";
import {
  GET_COLORINGS,
  GET_DEVELOPMENT_GAMES,
} from "../../graphql/queries/games";
import { OfferType } from "../../helpers/interfaces";
import { userVar } from "../../lib/apolloVars";
import styles from "./Offer.module.scss";

const Offer = ({ offer }: { offer: OfferType }) => {
  const { t } = useTranslation("common");
  const user = useReactiveVar<any>(userVar);
  const apolloClient = useApolloClient();
  const router = useRouter();
  const [assignOffer, { loading }] = useMutation(ASSIGN_OFFER);

  
  const handleOfferClick = () => {
    if (!user) return router.push("/register");
    assignOffer({
      variables: {
        offer_id: offer.id,
      },
      onCompleted(_data) {
        console.log(apolloClient);
        const user: any = userVar();
        const oldOffer = user?.offer;
        const updatedUser = {
          ...user,
          offer: oldOffer
            ? { ...oldOffer, offer_id: offer.id }
            : { offer_id: offer.id, __typename: "Offer" },
        };
        userVar(updatedUser);
        toast.success(t("operationSuccessful"));
      },

      refetchQueries: [
        {
          query: GET_COLORINGS,
          variables: {
            first: 8,
          },
        },
        {
          query: GET_DEVELOPMENT_GAMES,
          variables: {
            first: 8,
          },
        },
      ],
    });
  };
  return (
    <div
      className={styles.offer}
      // style={{ backgroundColor: offer.color }}
      // style={{ backgroundColor: "#16D5C2" }}
    >
      <h1 className={styles.title}> {offer.name} </h1>
      <div
        className={styles.description}
        dangerouslySetInnerHTML={{ __html: offer.description }}
      ></div>
      <p className={styles.price}> {offer.price_dt} </p>
      <button
        onClick={handleOfferClick}
        className="btn"
        disabled={user?.offer?.id === offer.id || loading}
      >
        {t("button.start")}
      </button>
    </div>
  );
};
export default Offer;
