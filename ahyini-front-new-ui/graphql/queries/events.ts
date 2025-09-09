import { gql } from "@apollo/client";

export const GET_EVENTS = gql`
  query events($first: Int!, $page: Int) {
    events(first: $first, page: $page) {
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
        lastPage
        firstItem
        lastItem
      }
    }
  }
`;

export const GET_EVENT = gql`
  query eventById($id: ID!) {
    eventById(id: $id) {
      id
      title
      description
      start_at
      end_at
      image
    }
  }
`;
