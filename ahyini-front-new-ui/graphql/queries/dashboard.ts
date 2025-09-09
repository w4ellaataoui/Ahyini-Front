import { gql } from "@apollo/client";
export const GET_STUDENT = gql`
  query studentById($student_id: ID!) {
    studentById(student_id: $student_id) {
      id
      username
      student {
        first_name
        last_name
        birthdate
        gender
        #   totalScores
        # totaldurations
        created_at
        updated_at
      }
    }
  }
`;
export const GET_STATISTICS = gql`
  query {
    statistics {
      duration
      score
    }
  }
`;
export const GET_STUDENTS = gql`
  query students($first: Int!, $page: Int, $term: String, $gender: String) {
    students(first: $first, page: $page, term: $term, gender: $gender) {
      data {
        id
        username
        student {
          id
          first_name
          last_name
          fullName
          gender
          birthdate
          totalScores
          totaldurations
          created_at
          updated_at
        }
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

export const GET_STUDENT_GAMES = gql`
  query studentsPlayings(
    $student_id: ID!
    $first: Int
    $page: Int
    $type: String!
    $term: String
  ) {
    studentsPlayings(
      student_id: $student_id
      first: $first
      page: $page
      type: $type
      term: $term
    ) {
      data {
        ... on Coloring {
          id
          title
          score
          duration
        }
        ... on Quiz {
          id
          title
          score
          duration
        }
        ... on Game {
          id
          title
          score
          duration
        }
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
