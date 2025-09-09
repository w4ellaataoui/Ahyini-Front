import { gql } from "@apollo/client";

//coloriage
export const GET_COLORINGS = gql`
  query colorings($first: Int!, $page: Int) {
    colorings(first: $first, page: $page) {
      data {
        id
        title
        img_before
        img_after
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
export const GET_COLORING = gql`
  query coloringById($id: ID!) {
    coloringById(id: $id) {
      id
      title
      img_before
      img_after
    }
  }
`;
//quiz
export const GET_QUIZ_CATEGORIES = gql`
  query {
    quizCategories {
      id
      name
      description
      image
    }
  }
`;
export const GET_QUIZZES = gql`
  query quizzes($first: Int!, $page: Int, $id: ID) {
    quizzes(first: $first, page: $page, id: $id) {
      data {
        id
        title
        description
        image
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
export const GET_QUIZ = gql`
  query quizQuestions($id: ID) {
    quizQuestions(id: $id) {
      id
      title
      restricted
      questions {
        id
        question
        responses {
          id
          response
          correct
        }
      }
    }
  }
`;

//dev durable
export const GET_DEVELOPMENT_GAMES = gql`
  query games($first: Int!, $page: Int) {
    games(first: $first, page: $page) {
      data {
        id
        identifier
        title
        description
        image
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
export const GET_GAME = gql`
  query gameByIdentifier($identifier: String!) {
    gameByIdentifier(identifier: $identifier) {
      id
      restricted
    }
  }
`;
