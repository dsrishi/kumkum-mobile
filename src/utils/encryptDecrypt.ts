export const encryptMessage = (text: string) => {
  // Simple encryption - in production use a proper encryption library
  return Buffer.from(text).toString("base64");
};

export const decryptMessage = (encryptedText: string) => {
  // Simple decryption - in production use a proper encryption library
  return Buffer.from(encryptedText, "base64").toString("utf-8");
};
