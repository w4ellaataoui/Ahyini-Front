import { gql } from "@apollo/client";

export const GET_ME = gql`
  query Me {
    me {
      id
      username
      email
      user_type
      offer {
        id
      }
      foundation {
        id
        name
        phone
        website
        address
      }
      father {
        id
        first_name
        last_name
        phone
      }
      student {
        id
        first_name
        last_name
        birthdate
        gender
      }
    }
  }
`;
