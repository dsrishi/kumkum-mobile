export enum ProfileImageSelectOption {
  CAMERA = "camera",
  GALLERY = "gallery",
}

export enum BottomNavigationScreens {
  PROFILE = "Profile",
  MESSAGES = "Messages",
  MATCHES = "Matches",
  SUGGESTIONS = "Suggestions",
  PREMIUM = "Premium",
}

export enum InteractionType {
  LIKE = "LIKE",
  DISLIKE = "DISLIKE",
  SUPER_LIKE = "SUPER_LIKE",
  SUPER_DISLIKE = "SUPER_DISLIKE",
}

export const religions = [
  { label: "Hinduism", value: "Hinduism" },
  { label: "Buddhism", value: "Buddhism" },
  { label: "Islam", value: "Islam" },
  { label: "Christianity", value: "Christianity" },
  { label: "Jainism", value: "Jainism" },
  { label: "Sikhism", value: "Sikhism" },
  { label: "Judaism", value: "Judaism" },
  { label: "Zoroastrianism", value: "Zoroastrianism" },
  { label: "Atheism/Agnosticism", value: "Atheism/Agnosticism" },
  { label: "Doesn’t matter", value: "Doesn’t matter" },
];

export const educations = [
  { label: "School Education", value: "School" },
  { label: "Vocational/Technical Education", value: "Vocational" },
  { label: "Diploma/Certificate Course", value: "Diploma" },
  { label: "Bachelor's Degree", value: "Bachelor's" },
  { label: "Master's Degree", value: "Master's" },
  { label: "Doctoral Degree", value: "Doctoral" },
];

export const careers = [
  { label: "Software Engineer", value: "Software Engineer" },
  { label: "Data Scientist", value: "Data Scientist" },
  { label: "Mechanical Engineer", value: "Mechanical Engineer" },
  { label: "Graphic Designer", value: "Graphic Designer" },
  { label: "Marketing Manager", value: "Marketing Manager" },
  { label: "Financial Analyst", value: "Financial Analyst" },
  { label: "Civil Engineer", value: "Civil Engineer" },
  { label: "Nurse Practitioner", value: "Nurse Practitioner" },
  {
    label: "Human Resources Specialist",
    value: "Human Resources Specialist",
  },
  { label: "Project Manager", value: "Project Manager" },
  { label: "My career is not listed", value: "not_listed" },
];

export const careersForFilters = [
  { label: "Software Engineer", value: "Software Engineer" },
  { label: "Data Scientist", value: "Data Scientist" },
  { label: "Mechanical Engineer", value: "Mechanical Engineer" },
  { label: "Graphic Designer", value: "Graphic Designer" },
  { label: "Marketing Manager", value: "Marketing Manager" },
  { label: "Financial Analyst", value: "Financial Analyst" },
  { label: "Civil Engineer", value: "Civil Engineer" },
  { label: "Nurse Practitioner", value: "Nurse Practitioner" },
  {
    label: "Human Resources Specialist",
    value: "Human Resources Specialist",
  },
  { label: "Project Manager", value: "Project Manager" },
];

export enum supaBaseOptions {
  SUPABASE_URL = "https://sb-datingapp.upviewtech.com",
  SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJyb2xlIjogInNlcnZpY2Vfcm9sZSIsCiAgImlzcyI6ICJzdXBhYmFzZSIsCiAgImlhdCI6IDE3MTg1NjI2MDAsCiAgImV4cCI6IDE4NzYzMjkwMDAKfQ.KxxrlAfoEQHetZQTOqNplU6wLMyjX4hu6-ywSKR3AD4",
}

export enum GraphQlOptions {
  GRAPHQL_URL = "https://api-datingapp.upviewtech.com/graphql",
}

export enum GoogleApiKey {
  GOOGLE_API_KEY = "AIzaSyCUNxYawwoHiRSmvta8uuVD1CWLwT8wmdI",
}

export enum GoogleAuth {
  CLIENT_ID_IOS = "3691519826-kka3r49m03ro15hepb1d8prunvojetdj.apps.googleusercontent.com",
  CLIENT_ID_ANDROID = "3691519826-4lftu3tfh7ru9e3kfvbgvntqltes719u.apps.googleusercontent.com",
  WEB_CLIENT_ID = "3691519826-95kej3qehtfk8goavsj6h0vq9torn9ss.apps.googleusercontent.com",
}

export enum FacebookAuth {
  APP_ID = "1495830727964453",
  CLIENT_SECRET = "928f1d5bc4ef648d4686d8469a2beedf",
}
