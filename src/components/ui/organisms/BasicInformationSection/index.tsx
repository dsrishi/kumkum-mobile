import { Text, View } from "react-native";
import EditProfileCard from "../../molecules/EditProfileCard";
import { FC, useState } from "react";
import ImageSectionList from "../ImageSectionList";
import { LocationType, ProfilePictureType } from "../../../../dataTypes";
import styles from "./styles";
import dayjs from "dayjs";
import EditProfileModal from "../../molecules/EditProfileModal";
import {
  updateLatitude,
  updateLongitude,
} from "../../../../services/ProfileServices/ProfileService";
import EditProfileDOBCard from "../../molecules/EditProfileDOBCard";
import requestLocationPermission from "../../../../helpers/Utils/LocationPermission";
import { fetchLocation } from "../../../../helpers/LocationHelper/LocationHelper";
import { useToast } from "react-native-toast-notifications";
import { useGlobalContext } from "../../../../context/globalStore";
import { genderUtil } from "../../../../utils/helper";
import { EditProfileEnum } from "../../../../types/EditProfile";
import { useNavigation } from "@react-navigation/native";
import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";

const BasicInformationSection: FC = () => {
   const navigation =
      useNavigation<
        AuthStackScreenProps<ScreenNames.EditProfileScreen>["navigation"]
      >();
  const { setProfileData, profileData, authorization } = useGlobalContext();
  const profileImages: ProfilePictureType[] =
    profileData?.profilePictures && profileData?.profilePictures.length > 0
      ? profileData?.profilePictures
      : [];
  const toast = useToast();
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editInfo, setEditInfo] = useState<{
    title: string;
    type: EditProfileEnum;
  }>();

  const hideInfoModal = () => {
    setModalVisible(false);
  };
  const handleEdit = (property: string, type: EditProfileEnum) => {
    setEditInfo({
      title: property,
      type: type,
    });
    setModalVisible(true);
  };

  const [toggle, setToggle] = useState<boolean>(
    profileData?.latitude && profileData?.longitude ? true : false
  );

  const updateLocationToStore = (lat: number | null, lng: number | null) => {
    setProfileData({
      ...profileData!,
      latitude: lat,
      longitude: lng,
    });
  };

  const updateLocation = async (isOn: boolean) => {
    setToggle(isOn);
    if (!isOn) {
      updateLatitude(null).then((res) => {
        if (res.data) {
          updateLongitude(null).then(async (result) => {
            if (result.data) {
              updateLocationToStore(null, null);
              toast.show("Location shared is off successfully", {
                type: "success",
              });
            } else {
              setToggle(!isOn);
              toast.show("Error in updating longitude", {
                type: "danger",
              });
              console.log("Error in updating longitude", result.error);
            }
          });
        } else {
          setToggle(!isOn);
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
                    updateLocationToStore(
                      location.coords.latitude,
                      location.coords.longitude
                    );
                    toast.show("Location shared is on successfully", {
                      type: "success",
                    });
                  } else {
                    setToggle(!isOn);
                    toast.show("Error in updating longitude", {
                      type: "danger",
                    });
                    console.log("Error in updating longitude", result.error);
                  }
                }
              );
            } else {
              setToggle(!isOn);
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
        <View
          style={{ marginTop: 20 }}
        >
          <ImageSectionList
            images={profileImages}
          />
        </View>
      </View>
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Bio"
        description={
          profileData?.bio
            ? profileData?.bio
            : "Add a bio to tell your matches more about yourself."
        }
        handleEdit={() => handleEdit("Bio", EditProfileEnum.Bio)}
        enableEdit
      />

      {(authorization?.primaryProvider === 'email' || authorization?.providers?.includes("email")) && (
        <>
          <View style={whiteDivider}></View>
          <EditProfileCard
            title="Email Address"
            description="Verify your email to easily recover your account when needed."
            // enableEdit
            enableVerifySuccess={authorization?.isEmailVerified ? true : false}
            enableVerify={!authorization?.isEmailVerified ? true : false}

            handleVerify={() =>
              navigation.navigate(ScreenNames.ChangeAccountScreen,{
                isEmail: true,
              })
            }
          />
        </>
      )}

      <>
        <View style={whiteDivider}></View>
        <EditProfileCard
          title="Phone number"
          description="Verify your phone to help us fight fake profiles and build trust."
          // enableEdit
          enableVerifySuccess={authorization?.isPhoneVerified ? true : false}
          enableVerify={!authorization?.isPhoneVerified ? true : false}
          handleVerify={() => navigation.navigate(ScreenNames.ChangeAccountScreen,{
            isEmail: false,
          })}
        />
      </>

      <View style={whiteDivider}></View>
      <EditProfileCard
        title="For whom are you looking for a match?"
        option={
          profileData?.matchPref
            ? profileData?.matchPref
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
          profileData?.latitude && profileData?.longitude
            ? "Shared"
            : "Precise (Off)"
        }
        enableEdit
        isToggle
        toggleValue={toggle}
        isQuestion
        handleEdit={() =>
          updateLocation(
            profileData?.latitude && profileData?.longitude ? false : true
          )
        }
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Name"
        option={
          profileData?.firstName
            ? profileData?.firstName +
              (profileData?.lastName ? " " + profileData?.lastName : "")
            : "Add your name"
        }
        enableEdit
        isQuestion
        handleEdit={() => handleEdit("Name", EditProfileEnum.Name)}
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Display Name"
        option={
          profileData?.displayName
            ? profileData?.displayName
            : "Add a display name"
        }
        handleEdit={() =>
          handleEdit("Display Name", EditProfileEnum.DisplayName)
        }
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Gender"
        option={
          profileData?.gender
            ? "I’m a " + genderUtil(profileData?.gender?.toString())
            : "Add your gender"
        }
        handleEdit={() => handleEdit("Gender", EditProfileEnum.Gender)}
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Looking to connect with a"
        option={
          profileData?.genderPref
            ? genderUtil(profileData?.genderPref?.toString())
            : "Add your prefer gender"
        }
        handleEdit={() =>
          handleEdit(
            "Gender Looking to connect with",
            EditProfileEnum.LookingToConnectWith
          )
        }
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileDOBCard
        title1="Birth Day"
        title2="Birth Day Visibility"
        description1={
          profileData?.dateOfBirth
            ? dayjs(profileData?.dateOfBirth).format("MM/DD/YYYY")
            : "Add your birth day"
        }
        handleEdit={() =>
          handleEdit("Birth Day Visibility", EditProfileEnum.BirthDateVisible)
        }
        description2={
          profileData?.dateOfBirthVisible
            ? "Visible to the Public."
            : "Not visible to the Public."
        }
        enableEdit
      />

      <EditProfileModal
        type={editInfo?.type!}
        title={editInfo?.title}
        visible={modalVisible}
        hideModal={hideInfoModal}
      />
    </View>
  );
};

export default BasicInformationSection;
