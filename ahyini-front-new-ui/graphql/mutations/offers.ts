import { gql } from "@apollo/client";

export const ASSIGN_OFFER = gql`
  mutation ($offer_id: ID) {
    createUserOffer(offer_id: $offer_id)
  }
`;
