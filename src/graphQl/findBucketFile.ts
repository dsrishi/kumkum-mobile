import { gql } from "@apollo/client";

export const findBucketFileQuery = (bucket: string, folder: string) => gql`
  query {
    listS3Files(bucket: "${bucket}", folder: "${folder}") {
      data
      message
      success
    }
  }
`;