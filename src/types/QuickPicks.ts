// QuickPick Question IDs
export enum QuickPickQuestionID {
  RELATIONSHIP_TYPE = "3d2bff22-e5f3-4129-9c53-c21070811a22",
  MARITAL_STATUS = "03977c9f-f351-4407-9bba-905fd4cbd14b",
  IDEAL_PARTNER_MARITAL_STATUS = "1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41",
  WORKOUT = "2393f869-824f-4d39-b88c-922c058a313f",
  BODY_SHAPE = "660d34f8-31f0-4a3c-bc88-78534d5820e6",
  DRINKING = "cc6d19e8-a936-41f4-a93e-041aabc563f7",
  SMOKING = "aea93db5-9c63-4f43-b5ae-7a11425edb68",
  WEEKEND_ACTIVITY = "71545a88-8877-465f-82fa-52cf36e12dcf",
  RELAXATION_METHOD = "773127a2-5c8a-411b-ba5e-8223113e4b2a",
  OUTDOOR_ACTIVITY = "8e0fd0aa-1994-4486-ad25-1012f591e950",
  MOVIE_GENRE = "b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7",
  CUISINE = "286cff21-0c2f-4a05-bf01-1eaac5f149bf",
  PASSIONATE_CAUSE = "aee59931-1291-4043-a9aa-16bbd3d35d20",
}

export type Option = {
  id: string;
  answer: string;
};

export type Answer = {
  id: string;
  quickPickAnswerId: string;
  preferred: boolean;
  answer: {
    id: string;
    answer: string;
  };
};

export type Question = {
  id: string;
  question: string;
  options: Option[];
  answers?: Answer[];
};
