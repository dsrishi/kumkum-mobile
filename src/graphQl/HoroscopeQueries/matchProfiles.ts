import { gql } from "@apollo/client";

export const GET_MATCH_PROFILES = gql(`
    query GetMatchProfiles($page: Float!, $limit: Float!, $distance: Float!) {
        matchProfile(
            paginationInput: {
                page: $page
                limit: $limit
            }
            filterInput: {
                distance: $distance
            }
        ) {
            message
            success
            data {
                score
                percentage
                profile {
                    id
                    gender
                    bio
                    latitude
                    longitude
                    dateOfBirth
                    displayName
                    career
                    height
                    firstName
                    lastName
                    email
                    matchPref
                    education
                    religion
                    genderPref
                    religionPref
                }
            }
        }
    }`);
