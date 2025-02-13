import { gql } from "@apollo/client";

export const CREATE_INTERACTION = gql`
  mutation CreateUserInteraction(
    $createInteractionInput: CreateInteractionInput!
  ) {
    createInteraction(createInteractionInput: $createInteractionInput) {
      message
      success
      data {
        message
        userInteractionType
        partnerInteractionType
      }
    }
  }
`;
