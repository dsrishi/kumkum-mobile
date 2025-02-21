import CryptoJS from "crypto-js";

const SECRET_KEY = "your-32-character-secret-key"; // Should be stored securely

// 🔹 Encrypt Function
export const encryptMessage = (message: string) => {
  const encrypted = CryptoJS.AES.encrypt(message, SECRET_KEY).toString();
  console.log(encrypted);
  return encrypted;
};

// 🔹 Decrypt Function
export const decryptMessage = (encryptedMessage: string) => {
  const bytes = CryptoJS.AES.decrypt(encryptedMessage, SECRET_KEY);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
  console.log(decrypted);
  return decrypted;
};
