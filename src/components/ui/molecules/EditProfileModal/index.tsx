import { Modal, Portal } from "react-native-paper";
import { Image, Text, View, TouchableOpacity } from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useMemo, useState } from "react";
import styles from "./styles";
import EditName from "./components/EditName";
import { MainProfileType, ProfilePictureType } from "../../../../dataTypes";
import {
  findEmailIsExistOrNot,
  getImageUrl,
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
import { useNavigation } from "@react-navigation/native";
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

interface Props {
  title?: string;
  visible: boolean;
  hideModal: () => void;
  profileData: MainProfileType;
  imageUrls?: ProfilePictureType[];
  setUpdateCompleted: React.Dispatch<React.SetStateAction<boolean>>;
}

const EditProfileModal: FC<Props> = ({
  title,
  visible,
  hideModal,
  profileData,
  setUpdateCompleted,
  imageUrls
}) => {
  const { modalContainer, headingText, headingBioText, cancel } = styles();

  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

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
  const toast = useToast();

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
    setPhone("0750970000");
    setHeight(profileData?.height?.toString());
    setBirthDateVisible(profileData?.dateOfBirthVisible);
    setHoroscopePref(profileData?.horoscopePref);
  }, [profileData]);

  const resetFields = () => {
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
    setPhone("0750970000");
    setHeight(profileData?.height?.toString());
    setBirthDateVisible(profileData?.dateOfBirthVisible);
    setHoroscopePref(profileData?.horoscopePref);
  };

  const handleUpdate = async () => {
    if (title === "Name") {
      setIsLoading(true);
      await updateFirstAndLastName(firstName, lastName)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if (title === "Display Name") {
      setIsLoading(true);
      await updateDisplayNameWithValidate(displayName)
        .then((res) => {
          if (res.data) {
            if (res.error) {
              toast.show(res.error.toString(), {
                type: "danger",
              });
            } else {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });
              hideModal();
              setUpdateCompleted(true);
            }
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
            setUpdateCompleted(true);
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
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if (title === "Education") {
      setIsLoading(true);
      await updateEducation(educationChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if (title === "Career") {
      setIsLoading(true);
      await updateCareer(career === "not_listed" ? careerInput : career)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }
    if (title === "Religion") {
      setIsLoading(true);
      await updateReligion(religion)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }
    if (title === "Interested religion to connect with") {
      setIsLoading(true);
      await updateReligionPref(religionLookingChecked)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }
    if (title === "Birth Location") {
      setIsLoading(true);
      await updateBirthPlace(birthLocation)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }
    if (title === "Birth Time") {
      setIsLoading(true);
      await updateBirthDate(birthTime)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if (title === "Height") {
      setIsLoading(true);
      const _height = parseInt(height);
      await updateHeight(_height)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if (title === "Horoscope belief") {
      setIsLoading(true);
      await updateHoroscopePref(horoscopePref)
        .then((res) => {
          if (res.data) {
            toast.show("Changes have been done successfully!", {
              type: "success",
            });
            hideModal();
            setUpdateCompleted(true);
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
        });
    }

    if(title === "Photos"){
      if (newImages && newImages.length > 0) {
        setIsLoading(true);
        newImages?.map(async (image) => {
          await uploadAndGetImageUrls(image).then(async (res) => {
            if (res?.error) {
              console.log("Error", res?.error);
            } else {
              if (res?.data) {
                await getImageUrl(res?.data.path).then(async (result) => {
                  await uploadProfilePicture(result.publicUrl).then((res) => {
                    if (res.error) {
                      console.log("Error", res.error);
                    }
                  });
                });
              }
            }
          });
        });
        setIsLoading(false);
        hideModal();
            setUpdateCompleted(true);
      }
    }
  };

  const setComponent = () => {
    switch (title) {
      case "Bio":
        return <EditBio value={bio} setValue={setBio} />;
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
        return <EditPhoneNo value={"0750970000"} setValue={setPhone} />;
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

        case "Photos" : 
        return <EditPhotos setNewUrls={setNewImages} urls={urls} setUrls={setUrls} />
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
      navigation.navigate(ScreenNames.VerifyEditPhoneScreen, {
        selectedNumber: phone,
      });
      resetFields();
      hideModal();
      // setIsLoading(true);
      // await findEmailIsExistOrNot(email)
      //   .then((res) => {
      //     if (res) {
      //       toast.show("The email address is already verified", {
      //         type: "success",
      //       });
      //       hideModal();
      //     } else {
      //       navigation.navigate(ScreenNames.VerifyEditEmailScreen, {
      //         selectedEmail: email,
      //       });
      //       resetFields();
      //       hideModal();
      //     }
      //   })
      //   .catch((err) => {
      //     toast.show("Something went wrong!", {
      //       type: "danger",
      //     });
      //   })
      //   .finally(() => {
      //     setIsLoading(false);
      //   });
    }
  };

  const openAlTool = () => {
    console.log("open");
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={() => {
          resetFields();
          hideModal();
        }}
        contentContainerStyle={modalContainer}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          {title && title === "Bio" ? (
            <>
              <Text style={headingBioText}>Edit {title}</Text>

              <TouchableOpacity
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
              </TouchableOpacity>
            </>
          ) : (
            <Text style={headingText}>Edit {title}</Text>
          )}
        </View>
        <View style={{ paddingTop: 36 }}>{setComponent()}</View>
        <View style={{ paddingHorizontal: 10, paddingVertical: 50 }}>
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
      </Modal>
    </Portal>
  );
};

export default EditProfileModal;
