import { gqlClient } from "../../api/ApolloClient";
import { findBucketFileQuery } from "../../graphQl/findBucketFile";

export const findBucketFileNameQuery = async (
  bucket: string,
  folder: string
): Promise<string | null> => {
  try {
    const query = findBucketFileQuery(bucket, folder);
    const response = await gqlClient.query({
      query: query,
    });
    const _data = response.data?.listS3Files?.data[0] || null;
    return _data;
  } catch (error) {
    console.error("findBucketFileQuery fetch error:", error);
    return null;
  }
};
