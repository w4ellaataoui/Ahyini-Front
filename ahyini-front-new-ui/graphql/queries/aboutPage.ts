import { gql } from "@apollo/client";

export const GET_PARTNERS = gql`
  query partners($first: Int!, $page: Int) {
    partners(first: $first, page: $page) {
      data {
        id
        name
        description
        image
      }
    }
  }
`;
export const GET_TEAM = gql`
  query teams {
    teams {
      id
      firstName
      lastName
      job
      image
    }
  }
`;
export const GET_NEWS = gql`
  query novels {
    novels {
      id
      src
    }
  }
`;
