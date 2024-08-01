import {
  ApolloClient,
  ApolloLink,
  InMemoryCache,
  createHttpLink,
} from "@apollo/client";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { GraphQlOptions } from "../constants";
import { setContext } from "@apollo/client/link/context";

const httpLink = createHttpLink({ uri: GraphQlOptions.GRAPHQL_URL });

const authLink = setContext(async (_, { headers }) => {
  const token = await AsyncStorage.getItem("access_token");
  console.log("Token", token);
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

export const gqlClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export const updateGqlClientHeaderToken = async () => {
  const token = await AsyncStorage.getItem("access_token");
  if (token) {
    const authLink = new ApolloLink((operation, forward) => {
      operation.setContext(({ headers = {} }) => {
        return {
          headers: {
            ...headers,
            Authorization: token ? `Bearer ${token}` : "",
          },
        };
      });
      console.log("operation Done");
      return forward(operation);
    });
    gqlClient.setLink(ApolloLink.from([authLink, httpLink]));
  }
};
