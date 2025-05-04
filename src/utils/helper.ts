export const genderUtil = (gender: string) => {
  return gender?.toLowerCase() === "female" ? "Woman" : "Man";
};
