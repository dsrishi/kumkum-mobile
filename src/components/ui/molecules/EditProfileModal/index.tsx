import { Modal, Portal } from "react-native-paper";
import {
  Text,
  View,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useCallback, useEffect, useMemo, useState } from "react";
import styles from "./styles";
import EditName from "./components/EditName";
import IconI from "react-native-vector-icons/Ionicons";
import {
  findEmailIsExistOrNot,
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
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import EditPhoneNo from "./components/EditPhoneNo";
import EditBio from "./components/EditBio";
import EditHeight from "./components/EditHeight";
import EditBirthDateVisibility from "./components/EditBirthDateVisibility";
import EditHoroscopePref from "./components/EditHoroscopePref";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import { GET_AI_GENERATED_BIO } from "../../../../graphQl/AiBioQueries/generateBio";
import { updateUserPhone } from "../../../../services/supabase/SupabaseAuth";
import { useKeyboard } from "@react-native-community/hooks";
import { useGlobalContext } from "../../../../context/globalStore";
import { profilePercentage } from "../../../../utils/profilePercentage";
import { validateInputs } from "../../../../utils/wordcheck";
import { EditProfileEnum } from "../../../../types/EditProfile";

interface Props {
  title?: string;
  visible: boolean;
  hideModal: () => void;
  type: EditProfileEnum;
}

interface FormDataState {
  bio: string;
  firstName: string;
  lastName: string | undefined;
  displayName: string;
  genderChecked: string;
  genderLookingChecked: string;
  educationChecked: string;
  career: string;
  careerInput: string;
  religion: string;
  religionLookingChecked: string;
  birthLocation: string;
  birthTime: string;
  birthDateVisible: boolean;
  horoscopePref: string;
  email: string;
  phone: string;
  height: string;
}

const EditProfileModal: FC<Props> = ({ title, visible, hideModal, type }) => {
  const { modalContainer, headingText, headingBioText, cancel } = styles();

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

  const [generatedBio, setGeneratedBio] = useState<string>("");
  const { setProfileData, profileData, authorization } = useGlobalContext();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAlreadyTaken, setIsAlreadyTaken] = useState<boolean>(false);
  const toast = useToast();
  const [isInfoVisible, setIsInfoVisible] = useState<boolean>(false);
  const [verifiedPhone, setVerifiedPhone] = useState<boolean>(false);
  const [isPercentageChange, setIsPercentageChange] = useState<boolean>(false);

  const [formData, setFormData] = useState<FormDataState>({
    bio: "",
    firstName: "",
    lastName: undefined,
    displayName: "",
    genderChecked: "",
    genderLookingChecked: "",
    educationChecked: "",
    career: "",
    careerInput: "",
    religion: "",
    religionLookingChecked: "",
    birthLocation: "",
    birthTime: "",
    birthDateVisible: false,
    horoscopePref: "",
    email: "",
    phone: "",
    height: "",
  });

  const updateFormField = (field: keyof FormDataState, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useFocusEffect(
    useCallback(() => {
      const updatePercentage = async () => {
        if (isPercentageChange) {
          const percentage = await profilePercentage();
          setProfileData({
            ...profileData!,
            profilePercentage: percentage!,
          });
        }
      };
      updatePercentage();
    }, [isPercentageChange])
  );

  useMemo(() => {
    if (!profileData) return;

    setFormData({
      bio: profileData?.bio || "",
      firstName: profileData?.firstName || "",
      lastName: profileData?.lastName || undefined,
      displayName: profileData?.displayName || "",
      genderChecked: profileData?.gender || "",
      genderLookingChecked: profileData?.genderPref || "",
      educationChecked: profileData?.education || "",
      career:
        profileData?.career !== "not_listed" ? profileData?.career || "" : "",
      careerInput:
        profileData?.career === "not_listed" ? profileData?.career : "",
      religion: profileData?.religion || "",
      religionLookingChecked: profileData?.religionPref || "",
      birthLocation: profileData?.birthPlace || "",
      birthTime: profileData?.birthPlace
        ? dayjs(profileData?.birthPlace).format("YYYY-MM-DD HH:mm:ss")
        : "",
      birthDateVisible: profileData?.dateOfBirthVisible || false,
      horoscopePref: profileData?.horoscopePref || "",
      email: profileData?.email || "",
      height: profileData?.height?.toString() || "",
      phone: authorization?.phone || "",
    });

    setVerifiedPhone(authorization?.isPhoneVerified || false);
    setIsAlreadyTaken(false);
  }, [profileData, authorization]);

  const resetFields = async () => {
    if (!profileData) return;

    setFormData({
      bio: profileData?.bio || "",
      firstName: profileData?.firstName || "",
      lastName: profileData?.lastName || undefined,
      displayName: profileData?.displayName || "",
      genderChecked: profileData?.gender || "",
      genderLookingChecked: profileData?.genderPref || "",
      educationChecked: profileData?.education || "",
      career:
        profileData?.career !== "not_listed" ? profileData?.career || "" : "",
      careerInput:
        profileData?.career === "not_listed" ? profileData?.career : "",
      religion: profileData?.religion || "",
      religionLookingChecked: profileData?.religionPref || "",
      birthLocation: profileData?.birthPlace || "",
      birthTime: profileData?.birthPlace
        ? dayjs(profileData?.birthPlace).format("YYYY-MM-DD HH:mm:ss")
        : "",
      birthDateVisible: profileData?.dateOfBirthVisible || false,
      horoscopePref: profileData?.horoscopePref || "",
      email: profileData?.email || "",
      height: profileData?.height?.toString() || "",
      phone: authorization?.phone || "",
    });

    setVerifiedPhone(authorization?.isPhoneVerified || false);
    setIsAlreadyTaken(false);
    setGeneratedBio("");
  };

  const handleUpdate = async () => {
    if (type === EditProfileEnum.Name) {
      setIsLoading(true);
      const validate = validateInputs(
        [formData.firstName, formData.lastName || ""],
        toast
      );
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateFirstAndLastName(
        formData.firstName,
        formData.lastName || undefined
      )
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              firstName: formData.firstName,
              lastName: formData.lastName ? formData.lastName : "",
            });

            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.DisplayName) {
      setIsLoading(true);
      const validate = validateInputs([formData.displayName], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateDisplayNameWithValidate(formData.displayName)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setIsPercentageChange(true);
            setProfileData({
              ...profileData!,
              displayName: formData.displayName,
            });
            hideModal();
            setIsAlreadyTaken(false);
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
    if (type === EditProfileEnum.Gender) {
      setIsLoading(true);
      await updateGender(formData.genderChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });

            hideModal();
            setProfileData({
              ...profileData!,
              gender: formData.genderChecked,
            });
            setIsPercentageChange(true);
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
    if (type === EditProfileEnum.Bio) {
      setIsLoading(true);
      const validate = validateInputs([formData.bio], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateBio(formData.bio)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              bio: formData.bio,
            });
            setIsPercentageChange(true);

            hideModal();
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
    if (type === EditProfileEnum.LookingToConnectWith) {
      setIsLoading(true);
      await updateGenderPref(formData.genderLookingChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              genderPref: formData.genderLookingChecked,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.BirthDateVisible) {
      setIsLoading(true);
      await updateBirthDateVisibility(formData.birthDateVisible)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              dateOfBirthVisible: formData.birthDateVisible,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.Education) {
      setIsLoading(true);
      await updateEducation(formData.educationChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              education: formData.educationChecked,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.Career) {
      setIsLoading(true);
      const _career =
        formData.career === "not_listed"
          ? formData?.careerInput
          : formData.career;
      const validate = validateInputs([_career], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateCareer(_career)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              career: _career,
            });
            setIsPercentageChange(true);

            hideModal();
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
    if (type === EditProfileEnum.MyReligion) {
      setIsLoading(true);
      const validate = validateInputs([formData.religion], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      await updateReligion(formData.religion)
        .then(async (res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              religion: formData.religion,
            });
            setIsPercentageChange(true);

            hideModal();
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
    if (type === EditProfileEnum.InterestedReligionToConnectWith) {
      setIsLoading(true);
      await updateReligionPref(formData.religionLookingChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              religionPref: formData.religionLookingChecked,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.BirthLocation) {
      setIsLoading(true);
      const validate = validateInputs([formData.birthLocation], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }

      await updateBirthPlace(formData.birthLocation)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              birthPlace: formData.birthLocation,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.BirthTime) {
      setIsLoading(true);
      const validate = validateInputs([formData.birthTime], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }

      await updateBirthDate(formData.birthTime)
        .then((res) => {
          if (dayjs(formData.birthTime).isValid()) {
            if (res.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });
              setProfileData({
                ...profileData!,
                dateOfBirth: formData.birthTime,
              });
              setIsPercentageChange(true);
              hideModal();
            } else {
              toast.show("Something went wrong!", {
                type: "danger",
              });
            }
          } else {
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
          setIsPercentageChange(false);
        });
    }
    if (type === EditProfileEnum.Height) {
      setIsLoading(true);
      const validate = validateInputs([formData.height], toast);
      if (!validate) {
        hideModal();
        setIsLoading(false);
        return;
      }
      const height = parseInt(formData.height);
      await updateHeight(height)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              height: height,
            });
            setIsPercentageChange(true);
            hideModal();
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
    if (type === EditProfileEnum.HoroscopeBelief) {
      setIsLoading(true);
      await updateHoroscopePref(formData.horoscopePref)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            setProfileData({
              ...profileData!,
              horoscopePref: formData.horoscopePref,
            });
            setIsPercentageChange(true);
            hideModal();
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
  };

  const setComponent = () => {
    switch (type) {
      case EditProfileEnum.Bio:
        return (
          <EditBio
            value={formData.bio}
            setValue={(val) => updateFormField("bio", val)}
            generatedBio={generatedBio}
          />
        );
      case EditProfileEnum.Name:
        return (
          <EditName
            firstName={formData.firstName}
            lastName={formData.lastName}
            setFirstName={(val) => updateFormField("firstName", val)}
            setLastName={(val) => updateFormField("lastName", val)}
          />
        );
      case EditProfileEnum.DisplayName:
        return (
          <EditDisplayName
            displayName={formData.displayName}
            setDisplayName={(val) => updateFormField("displayName", val)}
            isAlreadyTaken={isAlreadyTaken}
          />
        );
      case EditProfileEnum.Gender:
        return (
          <EditGender
            checked={formData.genderChecked}
            setChecked={(val) => updateFormField("genderChecked", val)}
          />
        );
      case EditProfileEnum.LookingToConnectWith:
        return (
          <EditGenderLooking
            checked={formData.genderLookingChecked}
            setChecked={(val) => updateFormField("genderLookingChecked", val)}
          />
        );
      case EditProfileEnum.Education:
        return (
          <EditEducation
            checked={formData.educationChecked}
            setChecked={(val) => updateFormField("educationChecked", val)}
          />
        );
      case EditProfileEnum.Career:
        return (
          <EditCareer
            value={formData.career}
            setValue={(val) => updateFormField("career", val)}
            inputValue={formData.careerInput}
            setInputValue={(val) => updateFormField("careerInput", val)}
          />
        );
      case EditProfileEnum.MyReligion:
        return (
          <EditReligion
            value={formData.religion}
            setValue={(val) => updateFormField("religion", val)}
          />
        );
      case EditProfileEnum.InterestedReligionToConnectWith:
        return (
          <EditReligionLooking
            checked={formData.religionLookingChecked}
            setChecked={(val) => updateFormField("religionLookingChecked", val)}
            religion={profileData?.religion!}
          />
        );
      case EditProfileEnum.BirthLocation:
        return (
          <EditBirthLocation
            value={formData.birthLocation}
            setValue={(val) => updateFormField("birthLocation", val)}
          />
        );
      case EditProfileEnum.BirthTime:
        return (
          <EditBirthTime
            dateOfBirth={profileData?.dateOfBirth!}
            setValue={(val) => updateFormField("birthTime", val)}
          />
        );
      case EditProfileEnum.Email:
        return (
          <EditEmail
            value={formData.email}
            setValue={(val) => updateFormField("email", val)}
          />
        );
      case EditProfileEnum.Phone:
        return (
          <EditPhoneNo
            value={formData.phone}
            setValue={(val) => updateFormField("phone", val)}
          />
        );
      case EditProfileEnum.Height:
        return (
          <EditHeight
            value={formData.height}
            setValue={(val) => updateFormField("height", val)}
          />
        );
      case EditProfileEnum.BirthDateVisible:
        return (
          <EditBirthDateVisibility
            dob={profileData?.dateOfBirth!}
            value={formData.birthDateVisible}
            setValue={(val) => updateFormField("birthDateVisible", val)}
          />
        );
      case EditProfileEnum.HoroscopeBelief:
        return (
          <EditHoroscopePref
            checked={formData.horoscopePref}
            setChecked={(val) => updateFormField("horoscopePref", val)}
          />
        );
      // case EditProfileEnum.ProfileImage:
      //   return (
      //     <EditPhotos
      //       setNewUrls={setNewImages}
      //       urls={urls}
      //       setUrls={setUrls}
      //       removedImages={removedImages}
      //       setRemovedImages={setRemovedImages}
      //     />
      //   );
      default:
        break;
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
          <View
            style={{ paddingTop: isKeyboardVisible?.keyboardShown ? 0 : 15 }}
          >
            {setComponent()}
          </View>
          <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
            <DButton
              title={"Save & Go back"
              }
              onPress={() => {
                 handleUpdate();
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
