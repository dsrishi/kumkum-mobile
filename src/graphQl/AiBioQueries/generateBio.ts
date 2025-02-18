import { gql } from "@apollo/client";

export const GET_AI_GENERATED_BIO = gql(`
    query GenerateBio($bio: String!) {
        generateBio(bio: $bio) {
            success
            data
        }
    }
`);
