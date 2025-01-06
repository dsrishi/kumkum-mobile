import { gql } from "@apollo/client";

export const getSuggestUserNameQuery = (userName: string) => gql`
  query {
    suggestUserName(userName: "${userName}") {
      data {
        canUse
        userName
        suggestions
      }
      message
      success
    }
  }
`;