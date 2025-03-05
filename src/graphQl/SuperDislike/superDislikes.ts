import { gql } from "@apollo/client";

export const SUPER_DISLIKES = (blocked: boolean) =>
  gql(`
    query{ 
        superDislikes(blocked: ${blocked}) {
            message
            data {
                id
              	displayName
              	dateOfBirth
              	bio
                score
                profilePercentage
                matchPercentage
                chatId
            }
        }
    }        
`);
