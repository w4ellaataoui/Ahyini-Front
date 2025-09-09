import { gql } from "@apollo/client";

export const REGISTER = gql`
  mutation (
    $user_type: UserType!
    $name: String
    $first_name: String
    $last_name: String
    $email: String
    $phone: String
    $username: String
    $password: String
    $password_confirmation: String
    $address: String
    $website: String
  ) {
    register(
      user_type: $user_type
      name: $name
      first_name: $first_name
      last_name: $last_name
      email: $email
      phone: $phone
      username: $username
      password: $password
      address: $address
      password_confirmation: $password_confirmation
      website: $website
    ) {
      id
      username
      email
      user_type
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

export const LOGIN = gql`
  mutation ($identifier: String!, $password: String!) {
    login(identifier: $identifier, password: $password) {
      token
      user {
        id
        username
        email
        user_type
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
  }
`;
export const REGISTER_SOCIAL = gql`
  mutation (
    $user_type: UserType!
    $email: String
    $username: String
    $name: String
    $first_name: String
    $last_name: String
    $phone: String
    $address: String
    $website: String
    $provider_id: String!
    $provider_type: ProviderType!
  ) {
    registerSocial(
      user_type: $user_type
      email: $email
      username: $username
      name: $name
      first_name: $first_name
      last_name: $last_name
      phone: $phone
      address: $address
      website: $website
      provider_id: $provider_id
      provider_type: $provider_type
    ) {
      token
      user {
        id
        username
        email
        user_type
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
  }
`;
export const LOGIN_SOCIAL = gql`
  mutation (
    $identifier: String
    $provider_id: String!
    $provider_type: ProviderType!
  ) {
    loginSocial(
      identifier: $identifier
      provider_id: $provider_id
      provider_type: $provider_type
    ) {
      token
      user {
        id
        username
        email
        user_type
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
  }
`;

export const FORGET_PASSWORD = gql`
  mutation ($email: String) {
    forgotPassword(email: $email)
  }
`;
export const RESET_PASSWORD = gql`
  mutation (
    $email: String
    $code: String
    $password: String!
    $password_confirmation: String!
  ) {
    resetPassword(
      email: $email
      code: $code
      password: $password
      password_confirmation: $password_confirmation
    )
  }
`;

export const LOGOUT = gql`
  mutation {
    logout
  }
`;
export const UPDATE_PROFILE = gql`
  mutation (
    $name: String
    $username: String
    $first_name: String
    $last_name: String
    $email: String
    $phone: String
    $website: String
    $address: String
  ) {
    update(
      name: $name
      username: $username
      first_name: $first_name
      last_name: $last_name
      email: $email
      phone: $phone
      website: $website
      address: $address
    ) {
      id
      username
      email
      user_type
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
export const UPDATE_PASSWORD = gql`
  mutation (
    $current_password: String
    $password: String
    $password_confirmation: String
  ) {
    updatePassword(
      current_password: $current_password
      password: $password
      password_confirmation: $password_confirmation
    ) {
      id
      username
      email
      user_type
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
