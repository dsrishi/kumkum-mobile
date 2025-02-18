import { gql } from "@apollo/client";

export const GET_MATCHED_PROFILES = gql(`
    query{ 
        matches{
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
