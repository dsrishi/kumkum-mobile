import { Filter } from "bad-words";
import { useToast } from "react-native-toast-notifications";

const filter = new Filter();

// Optionally add custom words
filter.addWords("porn", "sex", "improper");

export const containsBadWord = (text: string): boolean => {
  const hasBadWord = filter.isProfane(text);
  return hasBadWord; // returns true if contains bad word, false otherwise
};

export const validateInputs = (
  inputs: string[],
  toast: ReturnType<typeof useToast>
) => {
  const hasBadWord = inputs.some((input) => containsBadWord(input));
  if (hasBadWord) {
    toast.show("Please avoid using inappropriate language.", {
      type: "danger",
    });
    return false;
  }

  return true;
};
