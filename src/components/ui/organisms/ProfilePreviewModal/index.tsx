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

interface Props {
  profileData: MainProfileType[];
  uploadPictures: ProfilePictureType[];
  visible: boolean;
  hideModal: () => void;
  onPressViewHoroscope?: () => void;
}

const ProfilePreviewModal: FC<Props> = ({
  profileData,
  uploadPictures,
  visible,
  hideModal,
  onPressViewHoroscope,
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
                uri: uploadPictures[uploadPictures.length - 1]?.blobUrl,
              }}
            />
            <View style={imageContentContainer}>
              <View style={{ flexDirection: "column" }}>
                <Text style={contentTitleText}>
                  {profileData[0]?.displayName}
                </Text>
                <View style={{ flexDirection: "row" }}>
                  {/* <IconO
                    name="dot-fill"
                    size={20}
                    color={Colors.secondary000}
                  />
                  <Text style={subContentText}>Last seen Today</Text> */}
                </View>
              </View>
              <View>
                <View style={percentageWrapper}>
                  <Text style={percentageText}>
                    {profileData[0]?.profilePercentage}%
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={descriptionWrapper}>
            <View style={{ flexDirection: "row" }}>
              <Text>👋</Text>
              <Text style={descriptionText} numberOfLines={4}>
                {profileData[0]?.bio || "No bio available"}
              </Text>
            </View>
          </View>
          <View style={{ alignSelf: "center" }}>
            <View style={detailRowWrapper}>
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
                    ? profileData[0]?.email
                      ? profileData[0]?.email
                      : "Not provided"
                    : "Not provided"}
                </Text>
              </View>
            </View>

            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconI
                  name="briefcase-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>
                  {profileData[0]?.career || "Not provided"}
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
                  {calculateAge(profileData[0]?.dateOfBirth)}yrs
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
                  {profileData[0]?.height + "cm" || "Not provided"}
                </Text>
              </View>
              {profileData[0]?.horoscopePref !== "IDontBelieveInHoroscopes" && (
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
            </View>
          </View>
        </View>
      </Modal>
    </Portal>
  );
};

export default ProfilePreviewModal;
