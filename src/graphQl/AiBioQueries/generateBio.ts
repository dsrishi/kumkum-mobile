import { gql } from "@apollo/client";

export const GET_AI_GENERATED_BIO = gql(`
    query{
        generateBio(bio:"Hey"){
            success
            data
        }
    }`);
