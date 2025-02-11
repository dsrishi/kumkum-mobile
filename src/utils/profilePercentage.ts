import {
  getProfileFullData,
  updateProfileCompletePercentage,
} from "../services/ProfileServices/ProfileService";

interface QuickPick {
  quickPickId: string;
  quickPickAnswerId: string;
}
const quickPickMap = [
  { id: "3d2bff22-e5f3-4129-9c53-c21070811a22", value: 4 },
  { id: "03977c9f-f351-4407-9bba-905fd4cbd14b", value: 3 },
  { id: "1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41", value: 3 },
  { id: "2393f869-824f-4d39-b88c-922c058a313f", value: 3 },
  { id: "660d34f8-31f0-4a3c-bc88-78534d5820e6", value: 3 },
  { id: "cc6d19e8-a936-41f4-a93e-041aabc563f7", value: 2 },
  { id: "aea93db5-9c63-4f43-b5ae-7a11425edb68", value: 2 },
  { id: "71545a88-8877-465f-82fa-52cf36e12dcf", value: 3 },
  { id: "773127a2-5c8a-411b-ba5e-8223113e4b2a", value: 3 },
  { id: "8e0fd0aa-1994-4486-ad25-1012f591e950", value: 3 },
  { id: "b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7", value: 3 },
  { id: "286cff21-0c2f-4a05-bf01-1eaac5f149bf", value: 2 },
  { id: "aee59931-1291-4043-a9aa-16bbd3d35d20", value: 2 },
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
  console.log("Initial profile data:", profile);
  console.log("Starting percentage calculation");

  // Basic Information (Total: 20%)
  if (profile?.firstName && profile?.lastName && profile?.displayName) {
    percentage = addPercentage(percentage, 6);
    console.log("Name fields added: +6%, Current total:", percentage);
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

  if (profile?.horoscopePref && profile?.birthPlace) {
    percentage = addPercentage(percentage, 8);
    console.log(
      "Horoscope and birth place added: +8%, Current total:",
      percentage
    );
  } else {
    percentage = addPercentage(percentage, 8);
    console.log(
      "Default horoscope value added: +8%, Current total:",
      percentage
    );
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
