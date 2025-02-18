import { gql } from "@apollo/client";

export const UNMATCHED = gql(`
    query {
  unMatches {
    message
    data {
      id
      chatId
     	displayName
      dateOfBirth
      bio
      score
      profilePercentage
      matchPercentage
    }
  }
}
`);
