import { Text, View, TouchableOpacity } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC, useCallback, useEffect, useState } from "react";
import ImageSectionList from "../ImageSectionList";
import {
  LocationType,
  MainProfileType,
  ProfilePictureType,
} from "../../../../dataTypes";
import styles from "./styles";
import dayjs from "dayjs";
import EditProfileModal from "../../molecules/EditProfileModal";
import {
  getProfileData,
  getProfileImagesData,
  updateLatitude,
  updateLongitude,
} from "../../../../services/ProfileServices/ProfileService";
import { useFocusEffect } from "@react-navigation/native";
import { checkAuthMethod } from "../../../../services/supabase/SupabaseAuth";
import EditProfileDOBCard from "../../molecules/EditProfileDOBCard";
import requestLocationPermission from "../../../../helpers/Utils/LocationPermission";
import { fetchLocation } from "../../../../helpers/LocationHelper/LocationHelper";
import { useToast } from "react-native-toast-notifications";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  //images: ProfilePictureType[];
  setIsProfileUpdated: (isUpdated: boolean) => void;
}

const BasicInformationSection: FC<Props> = ({ setIsProfileUpdated }) => {
  // const [profileData, setProfileData] = useState<MainProfileType>();
  const [profileImages, setProfileImages] = useState<ProfilePictureType[]>([]);
  const [updateCompleted, setUpdateCompleted] = useState<boolean>(false);
  const [provider, setProvider] = useState<string>("");
  const { setProfileData, profileData } = useGlobalContext();

  const toast = useToast();

  async function fetchCheckAuthMethod() {
    const method = await checkAuthMethod();
    if (method) {
      setProvider(method?.provider ? method?.provider : "");
    }
  }

  const fetchProfileData = async () => {
    await getProfileData()
      .then((res) => {
        if (res.data) {
          const data = { ...res.data[0] };
          setProfileData(data);
        } else {
          console.log("Error fetching profile data");
        }
      })
      .catch((err) => {
        console.log("Error fetching profile data");
      });
  };

  const fetchProfileImagesData = async () => {
    await getProfileImagesData()
      .then((res) => {
        if (res.data) {
          setProfileImages(res?.data);
        } else {
          console.log("Error fetching profile images data");
        }
      })
      .catch((err) => {
        console.log("Error fetching profile images data");
      });
  };
  useFocusEffect(
    useCallback(() => {
      fetchProfileData();
      fetchProfileImagesData();
      fetchCheckAuthMethod();
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      if (updateCompleted) {
        fetchProfileImagesData();
        fetchProfileData();
        setUpdateCompleted(false);
        setIsProfileUpdated(false);
      }
    }, [updateCompleted])
  );

  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>("");

  const hideInfoModal = () => {
    setModalVisible(false);
  };
  const handleEdit = (property: string) => {
    setEditTitle(property);
    setModalVisible(true);
  };

  const updateLocation = async (isOn: boolean) => {
    if (!isOn) {
      updateLatitude(0).then((res) => {
        if (res.data) {
          updateLongitude(0).then(async (result) => {
            if (result.data) {
              toast.show("Location shared is off successfully", {
                type: "success",
              });
              setUpdateCompleted(true);
            } else {
              toast.show("Error in updating longitude", {
                type: "danger",
              });
              console.log("Error in updating longitude", result.error);
            }
          });
        } else {
          toast.show("Error in updating latitude", {
            type: "danger",
          });
          console.log("Error in updating latitude", res.error);
        }
      });
    } else {
      const access = await requestLocationPermission();

      if (access) {
        const location: LocationType = (await fetchLocation()) as LocationType;
        if (location) {
          updateLatitude(location.coords.latitude).then((res) => {
            if (res.data) {
              updateLongitude(location.coords.longitude).then(
                async (result) => {
                  if (result.data) {
                    toast.show("Location shared successfully", {
                      type: "success",
                    });
                    setUpdateCompleted(true);
                  } else {
                    toast.show("Error in updating longitude", {
                      type: "danger",
                    });
                    console.log("Error in updating longitude", result.error);
                  }
                }
              );
            } else {
              toast.show("Error in updating latitude", {
                type: "danger",
              });
              console.log("Error in updating latitude", res.error);
            }
          });
        }
      } else {
        toast.show("Location permission denied", {
          type: "danger",
        });
      }
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Basic Information</Text>
          <Text style={subheading}>Photos</Text>
        </View>
        <TouchableOpacity
          onPress={() => handleEdit("Photos")}
          style={{ marginTop: 20 }}
        >
          <ImageSectionList
            images={profileImages}
            onPressEdit={() => handleEdit("Photos")}
            onPressAddMore={() => handleEdit("Photos")}
            onPressRemove={() => handleEdit("Photos")}
          />
        </TouchableOpacity>
      </View>
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Bio"
        description={
          profileData[0]?.bio
            ? profileData[0]?.bio
            : "Add a bio to tell your matches more about yourself."
        }
        handleEdit={() => handleEdit("Bio")}
        enableEdit
      />
      <View style={whiteDivider}></View>
      {provider !== "phone" ? (
        <EditProfileCard
          title="Email Address"
          description="Verify your email to easily recover your account when needed."
          // enableEdit
          enableVerifySuccess
          handleEdit={() => handleEdit("Email Address")}
        />
      ) : (
        <EditProfileCard
          title="Phone number"
          description="Verify your phone to help us fight fake profiles and build trust."
          // enableEdit
          enableVerify
          handleEdit={() => handleEdit("Phone Number")}
        />
      )}
      {/* <View style={whiteDivider}></View> */}

      <View style={whiteDivider}></View>
      <EditProfileCard
        title="For whom are you looking for a match?"
        option={
          profileData[0]?.matchPref
            ? profileData[0]?.matchPref
            : "Add your match preference"
        }
        enableQuestion
        isQuestion
        questionText="This account type is designed for singles seeking their own partners. If you're a marriage broker or helping a relative find love, please create a separate account."
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Share your location to find nearby matches!"
        option={
          profileData[0]?.latitude && profileData[0]?.longitude
            ? "Shared"
            : "Precise (Off)"
        }
        enableEdit
        isToggle
        toggleValue={
          profileData[0]?.latitude && profileData[0]?.longitude ? true : false
        }
        isQuestion
        handleEdit={() =>
          updateLocation(
            profileData[0]?.latitude && profileData[0]?.longitude ? false : true
          )
        }
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Name"
        option={
          profileData[0]?.firstName
            ? profileData[0]?.firstName +
              (profileData[0]?.lastName ? " " + profileData[0]?.lastName : "")
            : "Add your name"
        }
        enableEdit
        isQuestion
        handleEdit={() => handleEdit("Name")}
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Display Name"
        option={
          profileData[0]?.displayName
            ? profileData[0]?.displayName
            : "Add a display name"
        }
        handleEdit={() => handleEdit("Display Name")}
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Gender"
        option={
          profileData[0]?.gender
            ? "I’m a " + profileData[0]?.gender
            : "Add your gender"
        }
        handleEdit={() => handleEdit("Gender")}
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Looking to connect with a"
        option={
          profileData[0]?.genderPref
            ? profileData[0]?.genderPref
            : "Add your prefer gender"
        }
        handleEdit={() => handleEdit("Gender Looking to connect with")}
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileDOBCard
        title1="Birth Day"
        title2="Birth Day Visibility"
        description1={
          profileData[0]?.dateOfBirth
            ? dayjs(profileData[0]?.dateOfBirth).format("MM/DD/YYYY")
            : "Add your birth day"
        }
        handleEdit={() => handleEdit("Birth Day Visibility")}
        description2={
          profileData[0]?.dateOfBirthVisible
            ? "Visible to the Public."
            : "Not visible to the Public."
        }
        enableEdit
      />

      <EditProfileModal
        title={editTitle}
        visible={modalVisible}
        hideModal={hideInfoModal}
        profileData={profileData[0]!}
        imageUrls={profileImages}
        setUpdateCompleted={setUpdateCompleted}
        setIsProfileUpdated={setIsProfileUpdated}
      />
    </View>
  );
};

export default BasicInformationSection;
