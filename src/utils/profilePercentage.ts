import {
  getProfileFullData,
  updateProfileCompletePercentage,
} from "../services/ProfileServices/ProfileService";
import { QuickPickQuestionID } from "../types/QuickPicks";

interface QuickPick {
  quickPickId: string;
  quickPickAnswerId: string;
}
const quickPickMap = [
  { id: QuickPickQuestionID.RELATIONSHIP_TYPE, value: 4 },
  { id: QuickPickQuestionID.MARITAL_STATUS, value: 3 },
  { id: QuickPickQuestionID.IDEAL_PARTNER_MARITAL_STATUS, value: 3 },
  { id: QuickPickQuestionID.WORKOUT, value: 3 },
  { id: QuickPickQuestionID.BODY_SHAPE, value: 3 },
  { id: QuickPickQuestionID.DRINKING, value: 2 },
  { id: QuickPickQuestionID.SMOKING, value: 2 },
  { id: QuickPickQuestionID.WEEKEND_ACTIVITY, value: 3 },
  { id: QuickPickQuestionID.RELAXATION_METHOD, value: 3 },
  { id: QuickPickQuestionID.OUTDOOR_ACTIVITY, value: 3 },
  { id: QuickPickQuestionID.MOVIE_GENRE, value: 3 },
  { id: QuickPickQuestionID.CUISINE, value: 2 },
  { id: QuickPickQuestionID.PASSIONATE_CAUSE, value: 2 },
];

// Helper function to safely add percentage points
const addPercentage = (current: number, points: number) => {
  const newTotal = current + points;
  return Math.min(newTotal, 100);
};

export const profilePercentage = async () => {
  const { data } = await getProfileFullData();
  if (!data || !data[0]) return;

  const profile = data[0];
  let percentage = 0;
  console.log("Starting percentage calculation");

  // Basic Information (Total: 20%)
  if(profile?.firstName) {
    percentage = addPercentage(percentage, 2);
    console.log("First name added: +2%, Current total:", percentage);
  }

  if(profile?.lastName) {
    percentage = addPercentage(percentage, 2);
    console.log("Last name added: +2%, Current total:", percentage);
  }

  if(profile?.displayName) {
    percentage = addPercentage(percentage, 2);
    console.log("Display name added: +2%, Current total:", percentage);
  }

  if (profile?.dateOfBirth) {
    percentage = addPercentage(percentage, 5);
    console.log("Date of birth added: +5%, Current total:", percentage);
  }

  if (profile?.gender) {
    percentage = addPercentage(percentage, 3);
    console.log("Gender added: +3%, Current total:", percentage);
  }

  if (profile?.height) {
    percentage = addPercentage(percentage, 4);
    console.log("Height added: +4%, Current total:", percentage);
  }

  if (profile?.bio) {
    percentage = addPercentage(percentage, 4);
    console.log("Bio added: +4%, Current total:", percentage);
  }

  // Location and Pictures (Total: 9%)
  if (profile?.latitude && profile?.longitude) {
    percentage = addPercentage(percentage, 5);
    console.log("Location added: +5%, Current total:", percentage);
  }

  if (profile?.profile_pictures?.length > 0) {
    const picturePoints = Math.min(profile.profile_pictures.length, 4);
    percentage = addPercentage(percentage, picturePoints);
    console.log(
      `Pictures added: +${picturePoints}%, Current total:`,
      percentage
    );
  }

  // Preferences (Total: 18%)
  if (profile?.matchPref) {
    percentage = addPercentage(percentage, 3);
    console.log("Match preference added: +3%, Current total:", percentage);
  }

  if (profile?.genderPref) {
    percentage = addPercentage(percentage, 3);
    console.log("Gender preference added: +3%, Current total:", percentage);
  }

  if (profile?.religionPref) {
    percentage = addPercentage(percentage, 4);
    console.log("Religion preference added: +4%, Current total:", percentage);
  }

  // Background Information (Total: 23%)
  if (profile?.education) {
    percentage = addPercentage(percentage, 6);
    console.log("Education added: +6%, Current total:", percentage);
  }

  if (profile?.career) {
    percentage = addPercentage(percentage, 5);
    console.log("Career added: +5%, Current total:", percentage);
  }

  if (profile?.religion) {
    percentage = addPercentage(percentage, 4);
    console.log("Religion added: +4%, Current total:", percentage);
  }

  if (profile?.horoscopePref) {
    percentage = addPercentage(percentage, 4);
    console.log(
      "Horoscope and birth place added: +8%, Current total:",
      percentage
    );
  }

  if (profile?.birthPlace) {
    percentage = addPercentage(percentage, 4);
    console.log("Birth place added: +4%, Current total:", percentage);
  }

  // Quick Picks (Maximum 30% from the map)
  if (profile?.profile_quick_picks?.length > 0) {
    const addedPercentages = new Set();
    let quickPickTotal = 0;

    profile.profile_quick_picks.forEach((pick: QuickPick) => {
      const matchingQuickPick = quickPickMap.find(
        (qp) => qp.id === pick.quickPickId && pick.quickPickAnswerId
      );

      if (matchingQuickPick && !addedPercentages.has(matchingQuickPick.id)) {
        quickPickTotal += matchingQuickPick.value;
        addedPercentages.add(matchingQuickPick.id);
      }
    });

    // Ensure quick picks don't push the total over 100%
    const pointsToAdd = Math.min(quickPickTotal, 100 - percentage);
    percentage = addPercentage(percentage, pointsToAdd);
    console.log(
      `Quick picks added: +${pointsToAdd}%, Current total:`,
      percentage
    );
  }

  console.log("Final profile completion percentage:", percentage);
  await updateProfileCompletePercentage(percentage);
  console.log("Profile percentage updated in database");

  return percentage;
};