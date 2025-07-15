import axios from "axios";
import EnvConfig from "../../utils/EnvConfig";

const api = EnvConfig.REKOGNITION_API;
export const awsRekognition = async (
  bucketName: string,
  objectKey: string
): Promise<{
  success: boolean;
  message: string;
} | null> => {
  try {
    const response = await axios.post(api, {
      bucketName: bucketName,
      objectKey: objectKey,
    });
    return response?.data;
  } catch (error) {
    console.error("Error calling Rekognition service:", error);
    return null;
  }
};
