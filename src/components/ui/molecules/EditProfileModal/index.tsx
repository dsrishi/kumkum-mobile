import { Modal, Portal } from "react-native-paper";
import {
  Image,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useCallback, useEffect, useMemo, useState } from "react";
import styles from "./styles";
import EditName from "./components/EditName";
import IconI from "react-native-vector-icons/Ionicons";
import { MainProfileType, ProfilePictureType } from "../../../../dataTypes";
import {
  deleteProfilePictures,
  findEmailIsExistOrNot,
  getImageUrl,
  getProfileImagesCount,
  updateBio,
  updateBirthDate,
  updateBirthDateVisibility,
  updateBirthPlace,
  updateCareer,
  updateDisplayNameWithValidate,
  updateEducation,
  updateFirstAndLastName,
  updateGender,
  updateGenderPref,
  updateHeight,
  updateHoroscopePref,
  updateReligion,
  updateReligionPref,
  uploadAndGetImageUrls,
  uploadProfilePicture,
} from "../../../../services/ProfileServices/ProfileService";
import dayjs from "dayjs";
import { useToast } from "react-native-toast-notifications";
import EditDisplayName from "./components/EditDisplayName";
import EditGender from "./components/EditGender";
import EditGenderLooking from "./components/EditGenderLooking";
import EditEducation from "./components/EditEducation";
import EditCareer from "./components/EditCareer";
import EditReligion from "./components/EditReligion";
import EditReligionLooking from "./components/EditReligionLooking";
import EditBirthLocation from "./components/EditBirthLocation";
import EditBirthTime from "./components/EditBirthTime";
import EditEmail from "./components/EditEmail";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import EditPhoneNo from "./components/EditPhoneNo";
import EditBio from "./components/EditBio";
import EditHeight from "./components/EditHeight";
import EditBirthDateVisibility from "./components/EditBirthDateVisibility";
import EditHoroscopePref from "./components/EditHoroscopePref";
import EditPhotos from "./components/EditPhotos";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import { GET_AI_GENERATED_BIO } from "../../../../graphQl/AiBioQueries/generateBio";
import {
  checkAuthMethod,
  sendOTPForPhoneVerification,
  updateUserPhone,
} from "../../../../services/supabase/SupabaseAuth";
import { updateProfilePercentageOnEdit } from "../../../../helpers/Utils/Utils";
import { useKeyboard } from "@react-native-community/hooks";
import { useGlobalContext } from "../../../../context/globalStore";
import { profilePercentage } from "../../../../utils/profilePercentage";
import { validateInputs } from "../../../../utils/wordcheck";
import { educations } from "../../../../constants";

interface Props {
  title?: string;
  visible: boolean;
  hideModal: () => void;
  profileData: MainProfileType;
  imageUrls?: ProfilePictureType[];
  setUpdateCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  setIsProfileUpdated: (isUpdated: boolean) => void;
}

const EditProfileModal: FC<Props> = ({
  title,
  visible,
  hideModal,
  profileData,
  setUpdateCompleted,
  imageUrls,
  setIsProfileUpdated,
}) => {
  const { modalContainer, headingText, headingBioText, cancel } = styles();

  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

  const [generatedBio, setGeneratedBio] = useState<string>("");
  const {
    setProfileData: setContextProfileData,
    profileData: contextProfileData,
  } = useGlobalContext();
  const [bio, setBio] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string | undefined>("");
  const [displayName, setDisplayName] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [genderChecked, setGenderChecked] = useState<string>("");
  const [genderLookingChecked, setGenderLookingChecked] = useState<string>("");
  const [educationChecked, setEducationChecked] = useState<string>("");
  const [career, setCareer] = useState<string>("");
  const [careerInput, setCareerInput] = useState<string>("");
  const [religion, setReligion] = useState<string>("");
  const [religionLookingChecked, setReligionLookingChecked] =
    useState<string>("");
  const [birthLocation, setBirthLocation] = useState<string>("");
  const [birthTime, setBirthTime] = useState<string>("");
  const [birthDateVisible, setBirthDateVisible] = useState<boolean>(false);
  const [horoscopePref, setHoroscopePref] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [urls, setUrls] = useState<ProfilePictureType[]>(imageUrls || []);
  const [newImages, setNewImages] = useState<string[]>([]);
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const [isAlreadyTaken, setIsAlreadyTaken] = useState<boolean>(false);
  const toast = useToast();
  const [isInfoVisible, setIsInfoVisible] = useState<boolean>(false);
  const [verifiedPhone, setVerifiedPhone] = useState<string>("");
  const [isPercentageChange, setIsPercentageChange] = useState<boolean>(false);

  async function fetchCheckAuthMethod() {
    const method = await checkAuthMethod();
    if (method) {
      setPhone(method?.phone ? method?.phone : "");
      setVerifiedPhone(method?.phone ? method?.phone : "");
    }
  }

  useEffect(() => {
    fetchCheckAuthMethod();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const updatePercentage = async () => {
        if (isPercentageChange) {
          const percentage = await profilePercentage();
          setContextProfileData([
            {
              ...contextProfileData[0],
              profilePercentage: percentage!,
            },
          ]);
        }
      };
      updatePercentage();
    }, [isPercentageChange])
  );

  useMemo(() => {
    setBio(profileData?.bio);
    setFirstName(profileData?.firstName);
    setLastName(profileData?.lastName ? profileData?.lastName : undefined);
    setDisplayName(profileData?.displayName);
    setGenderChecked(profileData?.gender);
    setGenderLookingChecked(profileData?.genderPref);
    setEducationChecked(profileData?.education);
    if (profileData?.career === "not_listed") {
      setCareerInput(profileData?.career);
    } else {
      setCareer(profileData?.career);
    }
    setReligion(profileData?.religion);
    setReligionLookingChecked(profileData?.religionPref);
    setBirthLocation(profileData?.birthPlace);
    setBirthTime(dayjs(profileData?.birthPlace).format("YYYY-MM-DD HH:mm:ss"));
    setEmail(profileData?.email);
    setHeight(profileData?.height?.toString());
    setBirthDateVisible(profileData?.dateOfBirthVisible);
    setHoroscopePref(profileData?.horoscopePref);
    setIsAlreadyTaken(false);
  }, [profileData]);

  useMemo(() => {
    setUrls(imageUrls && imageUrls?.length > 0 ? imageUrls : []);
  }, [imageUrls]);

  const resetFields = async () => {
    setBio(profileData?.bio);
    setFirstName(profileData?.firstName);
    setLastName(profileData?.lastName ? profileData?.lastName : undefined);
    setDisplayName(profileData?.displayName);
    setGenderChecked(profileData?.gender);
    setGenderLookingChecked(profileData?.genderPref);
    setEducationChecked(profileData?.education);
    if (profileData?.career === "not_listed") {
      setCareerInput(profileData?.career);
    } else {
      setCareer(profileData?.career);
    }
    setReligion(profileData?.religion);
    setReligionLookingChecked(profileData?.religionPref);
    setBirthLocation(profileData?.birthPlace);
    setBirthTime(dayjs(profileData?.birthPlace).format("YYYY-MM-DD HH:mm:ss"));
    setEmail(profileData?.email);
    setHeight(profileData?.height?.toString());
    setBirthDateVisible(profileData?.dateOfBirthVisible);
    setHoroscopePref(profileData?.horoscopePref);
    setIsAlreadyTaken(false);
    setGeneratedBio("");
    await fetchCheckAuthMethod();
  };
  const handleUpdate = async () => {
    if (title === "Name") {
      setIsLoading(true);
      const validate = validateInputs([firstName, lastName || ""], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateFirstAndLastName(firstName, lastName || undefined)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
            const firstName_result = await updateProfilePercentageOnEdit(
              profileData?.firstName ? true : false,
              firstName ? true : false,
              2
            );
            // firstName_result
            //   ? setIsProfileUpdated(true)
            //   : setIsProfileUpdated(false);
            const lastName_result = await updateProfilePercentageOnEdit(
              profileData?.lastName ? true : false,
              lastName ? true : false,
              2
            );
            // lastName_result
            //   ? setIsProfileUpdated(true)
            //   : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Display Name") {
      setIsLoading(true);
      const validate = validateInputs([displayName], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateDisplayNameWithValidate(displayName)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setIsPercentageChange(true);
            setContextProfileData(res.data);
            hideModal();
            // setUpdateCompleted(true);
            setIsAlreadyTaken(false);
            const result = await updateProfilePercentageOnEdit(
              profileData?.displayName ? true : false,
              displayName ? true : false,
              2
            );

            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            const errorMessage = res.error
              ? typeof res.error === "string"
                ? res.error
                : "Something went wrong!"
              : "Something went wrong!";
            toast.show(errorMessage, {
              type: "danger",
            });
            if (res.error === "Sorry, that name's taken. Please try another") {
              setIsAlreadyTaken(true);
            }
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Gender") {
      setIsLoading(true);
      await updateGender(genderChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });

            hideModal();
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            // setUpdateCompleted(true);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Bio") {
      setIsLoading(true);
      const validate = validateInputs([bio], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateBio(bio)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();

            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.bio ? true : false,
              bio ? true : false,
              4
            );
            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
            setContextProfileData(res.data);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Gender Looking to connect with") {
      setIsLoading(true);
      await updateGenderPref(genderLookingChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();

            // setUpdateCompleted(true);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Education") {
      setIsLoading(true);
      const validate = validateInputs([educationChecked], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateEducation(educationChecked)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);

            const result = await updateProfilePercentageOnEdit(
              profileData?.education ? true : false,
              educationChecked ? true : false,
              5
            );
            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Career") {
      setIsLoading(true);
      await updateCareer(career === "not_listed" ? careerInput : career)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.career ? true : false,
              career === "not_listed"
                ? careerInput
                  ? true
                  : false
                : career
                  ? true
                  : false,
              5
            );
            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }
    if (title === "Religion") {
      setIsLoading(true);
      await updateReligion(religion)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.religion ? true : false,
              religion ? true : false,
              4
            );
            result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }
    if (title === "Interested religion to connect with") {
      setIsLoading(true);
      await updateReligionPref(religionLookingChecked)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.religionPref ? true : false,
              religionLookingChecked ? true : false,
              4
            );
            result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }
    if (title === "Birth Location") {
      setIsLoading(true);
      const validate = validateInputs([birthLocation], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateBirthPlace(birthLocation)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }
    if (title === "Birth Time") {
      setIsLoading(true);
      const adjustedBirthTime = dayjs(birthTime);
      const newDate = adjustedBirthTime.add(30, "minute");
      const stringDate = newDate.format("YYYY-MM-DD HH:mm:ss");

      await updateBirthDate(stringDate)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Height") {
      setIsLoading(true);
      const _height = parseInt(height);
      await updateHeight(_height)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();

            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.height ? true : false,
              _height ? true : false,
              4
            );
            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Birth Day Visibility") {
      setIsLoading(true);
      await updateBirthDateVisibility(birthDateVisible)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();

            // setUpdateCompleted(true);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Horoscope belief") {
      setIsLoading(true);
      await updateHoroscopePref(horoscopePref)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setContextProfileData(res.data);
            setIsPercentageChange(true);
            hideModal();
            // setUpdateCompleted(true);
            const result = await updateProfilePercentageOnEdit(
              profileData?.horoscopePref ? true : false,
              horoscopePref ? true : false,
              4
            );
            // result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
          } else {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
          setIsPercentageChange(false);
        });
    }

    if (title === "Photos") {
      setIsLoading(true);
      try {
        // Handle image removals first
        if (removedImages && removedImages.length > 0) {
          const _removedImages = removedImages.filter(image => image !== null);
          if (_removedImages.length > 0) {
            const deleteResult = await deleteProfilePictures(_removedImages);
            if (deleteResult.error) {
              console.log("Error deleting images:", deleteResult.error);
            } else {
              await updateProfilePercentageOnEdit(true, false, _removedImages.length);
            }
          }
        }
    
        // Handle new images with proper Promise handling
        let uploadResults: boolean[] = [];
        let skipMessage = false;
        if (newImages && newImages.length > 0) {
          // Create array of promises for all uploads
          const uploadPromises = newImages.map(async (image) => {
            try {
              const uploadResult = await uploadAndGetImageUrls(image);
              if (!uploadResult?.success) {
                console.log("Error uploading:", uploadResult?.message);
                toast.show(uploadResult?.message as string, { type: "danger" });
                skipMessage = true
                return false;
              }
              
              if (uploadResult?.data) {
                const urlResult = await getImageUrl(uploadResult.data.path);
                const profileResult = await uploadProfilePicture(urlResult.publicUrl);
                
                if (profileResult.error) {
                  console.log("Error saving profile picture:", profileResult.error);
                  return false;
                }
                return true;
              }
              return false;
            } catch (error) {
              console.log("Upload error:", error);
              return false;
            }
          });
          
          // Wait for all uploads to complete
          uploadResults = await Promise.all(uploadPromises);
        }
    
        // Check if all uploads succeeded
        const allUploadsSucceeded = uploadResults.length > 0 ? 
          uploadResults.every(result => result === true) : 
          true;
    
        setIsLoading(false);
        
        if (newImages.length > 0 && !allUploadsSucceeded) {
          if(!skipMessage){
          toast.show("Some photos failed to upload", { type: "danger" });
          }
          skipMessage = false
        } else {
          toast.show("Changes have been done successfully!", { type: "success" });
        }
        
        await updatePercantage();
      } catch (error) {
        setIsLoading(false);
        console.log("Error in photo update:", error);
        toast.show("Something went wrong with photo updates", { type: "danger" });
        await updatePercantage();
      }
    }
  };

  const updatePercantage = async () => {
    const result = await updateProfilePercentageOnEdit(
      false,
      true,
      newImages?.length
    );
    result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
    hideModal();
    setUpdateCompleted(true);
  };

  const setComponent = () => {
    switch (title) {
      case "Bio":
        return (
          <EditBio value={bio} setValue={setBio} generatedBio={generatedBio} />
        );
      case "Name":
        return (
          <EditName
            firstName={firstName}
            lastName={lastName}
            setFirstName={setFirstName}
            setLastName={setLastName}
          />
        );
      case "Display Name":
        return (
          <EditDisplayName
            displayName={displayName}
            setDisplayName={setDisplayName}
            isAlreadyTaken={isAlreadyTaken}
          />
        );
      case "Gender":
        return (
          <EditGender checked={genderChecked} setChecked={setGenderChecked} />
        );
      case "Gender Looking to connect with":
        return (
          <EditGenderLooking
            checked={genderLookingChecked}
            setChecked={setGenderLookingChecked}
          />
        );
      case "Education":
        return (
          <EditEducation
            checked={educationChecked}
            setChecked={setEducationChecked}
          />
        );
      case "Career":
        return (
          <EditCareer
            value={career}
            setValue={setCareer}
            inputValue={careerInput}
            setInputValue={setCareerInput}
          />
        );
      case "Religion":
        return <EditReligion value={religion} setValue={setReligion} />;
      case "Interested religion to connect with":
        return (
          <EditReligionLooking
            checked={religionLookingChecked}
            setChecked={setReligionLookingChecked}
            religion={profileData?.religion}
          />
        );
      case "Birth Location":
        return (
          <EditBirthLocation
            value={birthLocation}
            setValue={setBirthLocation}
          />
        );
      case "Birth Time":
        return (
          <EditBirthTime
            dateOfBirth={profileData?.dateOfBirth}
            setValue={setBirthTime}
          />
        );
      case "Email Address":
        return <EditEmail value={profileData?.email} setValue={setEmail} />;
      case "Phone Number":
        return <EditPhoneNo value={phone} setValue={setPhone} />;
      case "Height":
        return <EditHeight value={height} setValue={setHeight} />;
      case "Birth Day Visibility":
        return (
          <EditBirthDateVisibility
            dob={profileData?.dateOfBirth}
            value={birthDateVisible}
            setValue={setBirthDateVisible}
          />
        );
      case "Horoscope belief":
        return (
          <EditHoroscopePref
            checked={horoscopePref}
            setChecked={setHoroscopePref}
          />
        );

      case "Photos":
        return (
          <EditPhotos
            setNewUrls={setNewImages}
            urls={urls}
            setUrls={setUrls}
            removedImages={removedImages}
            setRemovedImages={setRemovedImages}
          />
        );
      default:
        break;
    }
  };

  const navigateVerifyScreen = async () => {
    if (title === "Email Address") {
      setIsLoading(true);
      await findEmailIsExistOrNot(email)
        .then((res) => {
          if (res) {
            toast.show("The email address is already verified", {
              type: "success",
            });
            hideModal();
          } else {
            navigation.navigate(ScreenNames.VerifyEditEmailScreen, {
              selectedEmail: email,
            });
            resetFields();
            hideModal();
          }
        })
        .catch((err) => {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        })
        .finally(() => {
          setIsLoading(false);
        });
    }

    if (title === "Phone Number") {
      setIsLoading(true);
      if (verifiedPhone === phone) {
        toast.show("This phone number is already verified", {
          type: "success",
        });
        hideModal();
      } else {
        const response = await updateUserPhone(phone);
        if (response?.data) {
          toast.show("OTP sent successfully", {
            type: "success",
          });
          navigation.navigate(ScreenNames.VerifyEditPhoneScreen, {
            selectedNumber: phone,
          });
          resetFields();
          hideModal();
        } else {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        }
      }
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!visible) {
      setIsInfoVisible(false);
    }
  }, [visible]);

  const openAlTool = () => {
    setIsInfoVisible(!isInfoVisible);
  };

  const { data: AiGeneratedBio, loading } = useGqlQuery(GET_AI_GENERATED_BIO, {
    variables: {
      bio: generatedBio ? generatedBio : "",
    },
  });

  const onPressAiGenerate = () => {
    if (AiGeneratedBio) {
      setGeneratedBio(AiGeneratedBio.generateBio.data);
    }
    setIsInfoVisible(false);
  };

  const isKeyboardVisible = useKeyboard();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={() => {
          resetFields();
          hideModal();
        }}
        style={{
          justifyContent: isKeyboardVisible?.keyboardShown
            ? "flex-start"
            : "center",
        }}
        contentContainerStyle={modalContainer}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            {title && title === "Bio" ? (
              <View
                style={{
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  width: "100%",
                  alignItems: "flex-end",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Text style={headingBioText}>Edit {title}</Text>

                  {/* <TouchableOpacity
  onPress={openAlTool}
  style={{
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FFFFFF26",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <Image
    source={require("../../../../assets/ai.png")}
    style={{ width: 19, height: 19, alignSelf: "center" }}
  />
</TouchableOpacity> */}
                  <View style={{ position: "relative" }}>
                    <TouchableOpacity
                      style={{
                        backgroundColor: Colors.primary400,
                        borderRadius: 12,
                      }}
                      onPress={() => {
                        openAlTool();
                        Keyboard.dismiss();
                      }}
                    >
                      <IconI
                        style={{ padding: 10 }}
                        name="sparkles-outline"
                        size={15}
                        color={Colors.primary300}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                {isInfoVisible ? (
                  <TouchableOpacity
                    onPress={onPressAiGenerate}
                    style={{
                      marginTop: 10,
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: Colors.primary400,
                      padding: 5,
                      borderRadius: 12,

                      gap: 5,
                    }}
                  >
                    <View style={{ alignSelf: "center" }}>
                      <Text
                        style={{
                          fontFamily: FontFamily.interRegular,
                          fontSize: FontSize.sizeSmall,
                          color: Colors.primary600,
                          fontWeight: "400",
                          lineHeight: LineHeight.lineHeightSmall,
                        }}
                      >
                        Generate with AI
                      </Text>
                    </View>
                    <View
                      style={{
                        borderRadius: 999,
                        backgroundColor: Colors.secondary100,
                        marginLeft: 5,
                        justifyContent: "center",
                        alignSelf: "center",
                      }}
                    >
                      <IconI
                        style={{ padding: 5 }}
                        name="information"
                        size={15}
                        color={Colors.secondary300}
                      />
                    </View>
                  </TouchableOpacity>
                ) : (
                  <View
                    style={{
                      padding: 5,
                      height: 46,
                    }}
                  ></View>
                )}
              </View>
            ) : (
              <Text style={headingText}>Edit {title}</Text>
            )}
          </View>
          <View style={{ paddingTop: isKeyboardVisible ? 0 : 10 }}>
            {setComponent()}
          </View>
          <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
            <DButton
              title={
                title === "Email Address" || title === "Phone Number"
                  ? "Next"
                  : "Save & Go back"
              }
              onPress={() => {
                title === "Email Address" || title === "Phone Number"
                  ? navigateVerifyScreen()
                  : handleUpdate();
              }}
              isLoading={isLoading}
              isPrimary
            />
            <Text
              style={cancel}
              onPress={() => {
                resetFields();
                hideModal();
              }}
            >
              Discard changes & Go back
            </Text>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </Portal>
  );
};

export default EditProfileModal;
