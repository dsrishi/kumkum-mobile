import { gql } from "@apollo/client";
import { gqlClient } from "../../api/ApolloClient";

export const getSuggestUserNameQuery = (userName: string) => gql`
  query {
    suggestUserName(userName: "${userName}") {
      data {
        canUse
        userName
        suggestions
      }
      message
      success
    }
  }
`;

export const suggestUserName = async (
  userName: string
): Promise<{
  data: {
    canUse: boolean;
    userName: string;
    suggestions: string[];
  } | null;
  message: string | null;
  success: boolean;
}> => {
  try {
    const query = getSuggestUserNameQuery(userName);

    const response = await gqlClient.query({
      query: query,
    });
    
    return {
      data: response.data?.suggestUserName?.data || null,
      message: response.data?.suggestUserName?.message || null,
      success: response.data?.suggestUserName?.success || false,
    };
  } catch (error) {
    console.error('Username suggestion error:', error);
    return {
      data: null,
      message: null,
      success: false,
    };
  }
};

