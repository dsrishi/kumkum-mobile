import { gql } from "@apollo/client";

export const GET_GENERATED_HOROSCOPE = gql(`
    mutation GetMatchHoroscope($boyDetails: IndividualHoroscopeInput!, $girlDetails: IndividualHoroscopeInput!) {
        generateMatchedHoroscope(individualHoroscopeInput:{
            boyDetails: $boyDetails
            girlDetails: $girlDetails
        })
        {
            data{
                boySVG
                girlSVG
                horoscopeMatch{
                    message{
                        type
                        description
                    }
            }
        }
    }
}`);
