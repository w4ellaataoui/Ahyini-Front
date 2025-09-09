import { gql } from "@apollo/client";

export const CREATE_CONTACT = gql`
  mutation (
    $first_name: String
    $last_name: String
    $email: String
    $phone: String
    $subject: String
    $message: String
  ) {
    createContact(
      first_name: $first_name
      last_name: $last_name
      email: $email
      phone: $phone
      subject: $subject
      message: $message
    ) {
      id
      email
    }
  }
`;
