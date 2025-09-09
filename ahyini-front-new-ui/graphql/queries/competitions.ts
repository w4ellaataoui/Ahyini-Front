import { gql } from "@apollo/client";

export const GET_COMPETITIONS = gql`
  query competitions($first: Int!, $page: Int) {
    competitions(first: $first, page: $page) {
      data {
        id
        title
        description
        start_at
        end_at
        image
      }
      paginatorInfo {
        count
        hasMorePages
        perPage
        currentPage
        firstItem
        lastItem
      }
    }
  }
`;

export const GET_COMPETETION = gql`
  query competitionById($id: ID!) {
    competitionById(id: $id) {
      id
      title
      description
      start_at
      end_at
      image
    }
  }
`;
