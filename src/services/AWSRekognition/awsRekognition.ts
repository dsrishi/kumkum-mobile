import axios from "axios";
import Config from "react-native-config";

const api = Config.REKOGNITION_API!;
export const awsRekognition = async (bucketName: string, objectKey: string) : Promise<string | null>=> {
  try {
    const response = await axios.post(api, {
      bucketName: bucketName,
      objectKey: objectKey,
    });
    return response?.data?.message;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 400) {
      return `The image contains inappropriate content such as nudity or suggestive material.`;
    }
    console.error("Error calling Rekognition service:", error);
    return null;
  }
};
