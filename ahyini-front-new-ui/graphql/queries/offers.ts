import { gql } from "@apollo/client";

export const GET_OFFERS = gql`
  query {
    offers {
      father {
        id
        name
        description
        color
        price_dt
        duration
        subscribed
      }
      foundation {
        id
        name
        description
        color
        price_dt
        duration
        subscribed
      }
      both {
        id
        name
        description
        color
        price_dt
        duration
        subscribed
      }
    }
  }
`;

export const GET_USER_OFFERS = gql`
  query {
    userOffers {
      id
      name
      offer_type
      description
      color
      price_dt
      duration
      subscribed
    }
  }
`;
