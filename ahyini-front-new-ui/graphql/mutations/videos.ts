import { gql } from "@apollo/client";

export const RATE_VIDEO = gql`
  mutation ($id: ID, $rate: Float) {
    createRate(id: $id, rate: $rate)
  }
`;
