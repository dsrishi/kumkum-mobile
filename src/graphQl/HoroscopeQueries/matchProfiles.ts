import { gql } from "@apollo/client";

export const GET_MATCH_PROFILES = gql(`
    query GetMatchProfiles($distance: Float!) {
        matchProfile(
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
