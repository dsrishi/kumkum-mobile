//Calculate age from date of birth
export const calculateAge = (dob: string) => {
  const dateOfBirth = new Date(dob);
  const diff_ms = Date.now() - dateOfBirth.getTime();
  const age_dt = new Date(diff_ms);
  return Math.abs(age_dt.getUTCFullYear() - 1970);
};
