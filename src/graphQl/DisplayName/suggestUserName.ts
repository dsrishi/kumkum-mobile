import { gql } from "@apollo/client";

export const SUGGEST_USER_NAME = gql(`
    query GetSuggestUserName($userName: String){
  suggestUserName(userName: $userName){
    data{
      canUse
      userName
      suggestions
    }
    message
    success
  }
}    
`);
