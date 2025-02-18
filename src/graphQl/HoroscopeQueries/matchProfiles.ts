import { gql } from "@apollo/client";

export const GET_MATCH_PROFILES = gql(`
    query GetMatchProfiles($distance: Float, $maxAge: Float, $minAge: Float, $maxHeight: Float, $minHeight: Float, $religion: String, $education: String, $career: String) {
        matchProfile(
            filterInput: {
                distance: $distance
                maxAge: $maxAge
                minAge: $minAge
                minHeight: $minHeight
                maxHeight: $maxHeight
                religion: $religion
                education: $education
                career: $career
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
                    profilePercentage
                    onlineStatus
                    lastSeen
                   
                }
            }
        }
    }`);
