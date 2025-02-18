import { gql } from "@apollo/client";

export const SUPER_DISLIKES = gql(`
    query{ 
        superDislikes{
            message
            data {
                id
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
