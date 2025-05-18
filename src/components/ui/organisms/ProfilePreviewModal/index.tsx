import { Dimensions, Image, TouchableOpacity, View } from "react-native";
import {
  LocationType,
  MainProfileType,
  ProfilePictureType,
} from "../../../../dataTypes";
import { Modal, Portal, Text } from "react-native-paper";

import { Colors } from "../../../../../globalStyles";
import { FC, useEffect, useState } from "react";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconO from "react-native-vector-icons/Octicons";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { checkAuthMethod } from "../../../../services/supabase/SupabaseAuth";
import { getMarital } from "../../../../services/ProfileServices/ProfileService";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../../../../helpers/LocationHelper/LocationHelper";
import { convertDateToLastSeen } from "../../../../utils/lastSeenText";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressViewHoroscope?: () => void;
  profileData : MainProfileType;
}

const ProfilePreviewModal: FC<Props> = ({
  visible,
  hideModal,
  onPressViewHoroscope,
  profileData
}) => {
  const navigation = useNavigation();
  const [phone, setPhone] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [location, setLocation] = useState<string>("");
  const width = Dimensions.get("screen").width;
  const {
    modalContainer,
    modalWrapper,
    imageContainer,
    imageContentContainer,
    contentTitleText,
    subContentText,
    percentageWrapper,
    percentageText,
    descriptionWrapper,
    descriptionText,
    detailRowWrapper,
    detailRowInnerWrapperLeft,
    detailRowInnerWrapperRight,
    detailsText,
    textButton,
  } = styles(width);

  const navigateScreen = () => {
    hideModal();
    navigation.navigate("ProfileModelHoroscopeScreen" as never);
  };

  async function fetchCheckAuthMethod() {
    const method = await checkAuthMethod();
    if (method) {
      setPhone(method?.phone ? method?.phone : "");
    }
  }

  async function getMaritalStatus() {
    const data = await getMarital();
    if (data?.error) {
      console.log("getMaritalStatus error", data?.error);
    } else {
      setMaritalStatus(data?.data?.answer);
    }
  }

  const fetchCurrentLocation = async () => {
    const location: LocationType = (await fetchLocation()) as LocationType;
    await getAddressFromCoordinates(
      location.coords.latitude,
      location.coords.longitude
    ).then((res) => {
      if (res) {
        setLocation(res);
      } else {
        console.log("Error in fetching address from coordinates");
      }
    });
  };

  useEffect(() => {
    fetchCheckAuthMethod();
    getMaritalStatus();
    fetchCurrentLocation();
  }, []);

  type DetailItem = {
    icon: JSX.Element;
    text: string | number | undefined;
  };

  const ProfileDetailRow = () => {
    // Create initial data array with all possible items
    const allDetails: DetailItem[] = [
      {
        icon: (
          <IconI name="briefcase-outline" size={20} color={Colors.primary300} />
        ),
        text: profileData?.career && profileData?.career,
      },
      {
        icon: (
          <IconI name="location-outline" size={20} color={Colors.primary300} />
        ),
        text: location && location,
      },
      {
        icon: (
          <IconI
            name="heart-half-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text: maritalStatus && maritalStatus,
      },
      {
        icon: (
          <IconMC
            name="cake-variant-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text:
          profileData?.dateOfBirth &&
          `${calculateAge(profileData?.dateOfBirth)}yrs`,
      },
      {
        icon: (
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
        ),
        text:
          profileData?.height && profileData?.height !== 1
            ? `${profileData?.height} cm`
            : "",
      },
      {
        icon: (
          <IconI name="star-half-outline" size={18} color={Colors.primary600} />
        ),
        text:
          profileData?.horoscopePref !== "IDontBelieveInHoroscopes"
            ? "View Horoscope"
            : undefined,
      },
    ];

    // Filter out invalid entries and create a single array of valid items
    const validDetails = allDetails.filter((item) => item.text);

    // Distribute details between left and right columns
    const leftDetails: DetailItem[] = [];
    const rightDetails: DetailItem[] = [];

    validDetails.forEach((item, index) => {
      if (index % 2 === 0) {
        leftDetails.push(item);
      } else {
        rightDetails.push(item);
      }
    });

    return leftDetails.map((leftItem: DetailItem, index: number) => (
      <View key={index} style={detailRowWrapper}>
        <View key={leftItem.text} style={detailRowInnerWrapperLeft}>
          {leftDetails[index].icon}

          {leftItem.text === "View Horoscope" ? (
            <TouchableOpacity style={textButton} onPress={navigateScreen}>
              <Text
                style={[
                  detailsText,
                  {
                    fontWeight: "bold",
                    color: Colors.primary300,
                  },
                ]}
              >
                View Horoscope
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={detailsText}>{leftItem.text || "Not provided"}</Text>
          )}
        </View>
        {rightDetails[index] && (
          <View
            key={rightDetails[index].text}
            style={detailRowInnerWrapperRight}
          >
            {rightDetails[index].icon}
            {rightDetails[index].text === "View Horoscope" ? (
              <TouchableOpacity style={textButton} onPress={navigateScreen}>
                <Text
                  style={[
                    detailsText,
                    {
                      fontWeight: "bold",
                    },
                  ]}
                >
                  View Horoscope
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={detailsText}>
                {rightDetails[index].text || "Not provided"}
              </Text>
            )}
          </View>
        )}
      </View>
    ));
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
      >
        <View style={modalWrapper}>
          <View>
         <Image
              style={imageContainer}
              source={{
                uri: profileData?.profilePictures && profileData?.profilePictures?.length > 0 ? profileData?.profilePictures[0]?.blobUrl :
                require("../../../../assets/blankUser.png"),
              }}
            />
            <View style={imageContentContainer}>
              <View style={{ flexDirection: "column" }}>
                <Text style={contentTitleText}>
                  {profileData?.displayName}
                </Text>
                <View style={{ flexDirection: "row" }}>
                  {profileData?.onlineStatus ? (
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <IconO
                        name="dot-fill"
                        size={20}
                        color={Colors.secondary000}
                      />
                      <Text
                        style={[
                          subContentText,
                          {
                            paddingLeft: 5,
                          },
                        ]}
                      >
                        Online
                      </Text>
                    </View>
                  ) : (
                    <Text style={subContentText}>
                      {convertDateToLastSeen(profileData?.lastSeen)}
                    </Text>
                  )}
                </View>
              </View>
              <View>
                <View style={percentageWrapper}>
                  <Text style={percentageText}>
                    {profileData?.profilePercentage}%
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={descriptionWrapper}>
            <View style={{ flexDirection: "row" }}>
              <Text>👋</Text>
              <Text style={descriptionText} numberOfLines={4}>
                {profileData?.bio || "No bio available"}
              </Text>
            </View>
          </View>
          <View style={{ alignSelf: "center" }}>
            {/* <View style={detailRowWrapper}>
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <IconI
                  name="shield-checkmark-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {(phone ? phone + ", " : "") + profileData &&
                  profileData?.length > 0
                    ? profileData?.email
                      ? profileData?.email
                      : "Not provided"
                    : "Not provided"}
                </Text>
              </View>
            </View> */}

            {/* <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconI
                  name="briefcase-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {profileData?.career || "Not provided"}
                </Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconI
                  name="location-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>{location || "Not provided"}</Text>
              </View>
            </View>
            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconI
                  name="heart-half-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {maritalStatus || "Not provided"}
                </Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconMC
                  name="cake-variant-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {calculateAge(profileData?.dateOfBirth)}yrs
                </Text>
              </View>
            </View>
           
            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconMC
                  name="arrow-up-down"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {profileData?.height + "cm" || "Not provided"}
                </Text>
              </View>
              {profileData?.horoscopePref !== "IDontBelieveInHoroscopes" && (
                <View style={detailRowInnerWrapperRight}>
                  <IconI
                    name="star-half-outline"
                    size={18}
                    color={Colors.primary600}
                  />
                  <TouchableOpacity style={textButton} onPress={navigateScreen}>
                    <Text style={detailsText}>View Horoscope</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View> */}
            <ProfileDetailRow />
          </View>
        </View>
      </Modal>
    </Portal>
  );
};

export default ProfilePreviewModal;
