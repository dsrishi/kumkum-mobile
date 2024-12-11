import { gql } from "@apollo/client";

export const UNMATCHED = gql(`
    query {
  unMatches {
    message
    data {
      id
      firstName
      lastName
      gender
      displayName
              	dateOfBirth
              	bio
                score
    }
  }
}
`);
