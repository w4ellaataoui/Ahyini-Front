import { gql } from "@apollo/client";

export const GET_CATEGORIZED_CARTOONS = gql`
  query {
    cartoonCategories {
      id
      name
      description
      image
      videos {
        id
        title
        description
        thumbnail
        rate
        views_count
        type
        restricted
      }
    }
  }
`;
export const GET_CARTOONS_CATEGORIES = gql`
  query {
    cartoonCategories {
      id
      name
    }
  }
`;
export const GET_CARTOONS = gql`
  query cartoons($first: Int!, $page: Int, $id: ID) {
    cartoons(first: $first, page: $page, id: $id) {
      data {
        id
        title
        type
        description
        thumbnail
        rate
        views_count
        restricted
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

export const GET_VIDEOS = gql`
  query videos(
    $first: Int!
    $page: Int
    $term: String
    $type: String
    $orderBy: [QueryVideosOrderByOrderByClause!]
  ) {
    videos(
      first: $first
      page: $page
      term: $term
      type: $type
      orderBy: $orderBy
    ) {
      data {
        id
        title
        description
        hls
        thumbnail
        rate
        views_count
        restricted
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

export const GET_VIDEO = gql`
  query ($id: ID!) {
    videoById(id: $id) {
      id
      title
      description
      hls
      thumbnail
      rate
      views_count
      restricted
      rated
      rating
    }
  }
`;
