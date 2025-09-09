import { gql } from "@apollo/client";

export const CREATE_STUDENTS = gql`
  mutation ($students: [StudentInput]!) {
    createStudent(students: $students) {
      id
      first_name
      last_name
      birthdate
      # gender
      user {
        id
        username
        email
        user_type
      }
    }
  }
`;
export const DELETE_STUDENTS = gql`
  mutation ($students_ids: [ID]) {
    deleteStudents(students_ids: $students_ids)
  }
`;
export const UPDATE_STUDENT = gql`
  mutation (
    $student_id: ID
    $first_name: String
    $last_name: String
    $birthdate: String
    $username: String
    $gender: String
  ) {
    updateStudent(
      student_id: $student_id
      first_name: $first_name
      last_name: $last_name
      birthdate: $birthdate
      username: $username
      gender: $gender
    )
  }
`;

export const EXPORT_STUDENTS = gql`
  query ($ids: [ID]) {
    exportStudents(ids: $ids)
  }
`;
export const PRINT_STUDENTS = gql`
  query ($ids: [ID]) {
    printStudents(ids: $ids)
  }
`;
