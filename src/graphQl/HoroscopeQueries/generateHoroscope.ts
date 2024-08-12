import { gql } from "@apollo/client";

export const GET_GENERATED_HOROSCOPE = gql(`
    mutation GetGeneratedHoroscope($latitude: String!, $longitude: String!, $birthDateTime: DateTime!, $birthPlace: String!) {
        generateHoroscope(
            individualHoroscopeInput: {
                latitude: $latitude
                longitude: $longitude
                birthDateTime: $birthDateTime
                birthPlace: $birthPlace
            }
        ) {
            message
            data {
                firstName
                lastName
                gender
                latitude
                longitude
                birthDate
                birthTime
                birthPlace
                ayanType
                lagnaChartSVG
                navamsaChartSVG
                planetPositions{
                    planet_position{
                        id
                        name
                        rasi{
                            id
                            name
                            lord{
                                id
                                name
                                vedic_name
                            }
                        }
                        position
                        degree
                    }
                }
            
                birthDetails {
                    nakshatra {
                        id
                        name
                        lord {
                            id
                            name
                            vedic_name
                        }
                        pada
                    }
                    chandra_rasi {
                        id
                        name
                        lord {
                            id
                            name
                            vedic_name
                        }
                    }
                    soorya_rasi {
                        id
                        name
                        lord {
                            id
                            name
                            vedic_name
                        }
                    }
                    zodiac {
                        id
                        name
                    }
                    additional_info {
                        deity
                        ganam
                        symbol
                        animal_sign
                        nadi
                        color
                        best_direction
                        syllables
                        birth_stone
                        gender
                        planet
                        enemy_yoni
                    }
                }
            }
        }
}`);
