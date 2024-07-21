import { QuestionType } from "./dataTypes";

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

export enum supaBaseOptions {
  SUPABASE_URL = "https://sb-datingapp.upviewtech.com",
  SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJyb2xlIjogInNlcnZpY2Vfcm9sZSIsCiAgImlzcyI6ICJzdXBhYmFzZSIsCiAgImlhdCI6IDE3MTg1NjI2MDAsCiAgImV4cCI6IDE4NzYzMjkwMDAKfQ.KxxrlAfoEQHetZQTOqNplU6wLMyjX4hu6-ywSKR3AD4",
}

export enum GoogleAuth {
  CLIENT_ID_IOS = "3691519826-kka3r49m03ro15hepb1d8prunvojetdj",
  CLIENT_ID_ANDROID = "3691519826-4lftu3tfh7ru9e3kfvbgvntqltes719u",
}

export enum FacebookAuth {
  APP_ID = "1495830727964453",
  CLIENT_SECRET = "928f1d5bc4ef648d4686d8469a2beedf",
}

export const quickPicksQuestionList: QuestionType[] = [
  {
    question: "What type of relationship are you looking for?",
    options: [
      "Something casual",
      "Something Serious",
      "Open to anything",
      "Not sure yet",
    ],
    isEnablePreferNotToSay: false,
    multipleSelection: false,
  },
  {
    question: "What is your Marital status?",
    options: [
      "Single",
      "Married",
      "Single parent",
      "Divorced / Separate",
      "Widowed",
    ],
    isEnablePreferNotToSay: false,
    multipleSelection: false,
  },
  {
    question: "What is your ideal partner's marital status?",
    options: [
      "Single",
      "Married",
      "Divorced / Separate",
      "Widowed",
      "Single parent",
    ],
    isEnablePreferNotToSay: false,
    multipleSelection: false,
  },
  {
    question: "How tall are you?",
    options: [
      "Below 4 Feet",
      "Between 4 to 5 Feet",
      "Between 5 to 6 Feet",
      "Taller than 6 Feet",
    ],
    isEnablePreferNotToSay: false,
    multipleSelection: false,
  },
  {
    question: "Do you workout?",
    options: ["Yes, often", "Yes, sometimes", "Rarely", "No, never"],
    isEnablePreferNotToSay: true,
    multipleSelection: false,
  },
  {
    question: "What is your body shape?",
    options: ["Athletic", "Average", "Curvy", "Slim"],
    isEnablePreferNotToSay: true,
    multipleSelection: false,
  },
  {
    question: "Do you Drink?",
    options: ["Socially", "No, never"],
    isEnablePreferNotToSay: true,
    multipleSelection: false,
  },
  {
    question: "Do you Smoke?",
    options: ["Occasionally", "Trying to Quit", "Don’t smoke"],
    isEnablePreferNotToSay: true,
    multipleSelection: false,
  },
];

export const favouritesQuestionList: QuestionType[] = [
  {
    question: "What's your favorite way to spend a weekend?",
    options: [
      "Relaxing at home",
      "Exploring outdoors",
      "Trying new restaurants",
      "Catching up with friends/family",
      "Watching movies/shows",
    ],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
  {
    question: "What's your go-to method for relaxation?",
    options: [
      "Reading a book",
      "Listening to music",
      "Spend time in nature",
      "Meditation/Yoga",
      "Watch funny videos",
    ],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
  {
    question: "What outdoor activity do you enjoy the most?",
    options: [
      "Hiking/Trekking",
      "Playing sports",
      "Beach activities",
      "Biking/Cycling",
      "Camping",
    ],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
  {
    question: "Pick your favorite movie genre to watch on a cozy night in.",
    options: [
      "Comedy",
      "Romance",
      "Action/Thriller",
      "Sci-Fi/Fantasy",
      "Documentary",
    ],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
  {
    question: "What are your favorite cuisines?",
    options: ["Italian", "Mexican", "Indian", "Thai", "Chinese"],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
  {
    question: "What cause are you most passionate about?",
    options: [
      "Environmental issues",
      "Animal welfare",
      "Social justice",
      "Education/Literacy",
      "Global health",
    ],
    isEnablePreferNotToSay: true,
    multipleSelection: true,
  },
];
