import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import {
  updateLatitude,
  updateLongitude,
} from "../../../../services/ProfileServices/ProfileService";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import InfoModal from "../../../ui/organisms/InfoModal";
import { LocationType } from "../../../../dataTypes";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { fetchLocation } from "../../../../helpers/LocationHelper/LocationHelper";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";

const ShareLocationScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ShareLocationScreen>["navigation"]
    >();

  const [infoModalVisible, setInfoModalVisible] = useState<boolean>(false);
  const [isLocationFetching, setIsLocationFetching] = useState<boolean>(false);

  const navigateToProfileName = async () => {
    const location: LocationType = (await fetchLocation()) as LocationType;
    if (location) {
      setIsLocationFetching(true);
      updateLatitude(location.coords.latitude).then((res) => {
        if (res.data) {
          updateLongitude(location.coords.longitude).then((result) => {
            if (result.data) {
              updateProfilePercentage(5);
              navigation.navigate(ScreenNames.ProfileNameScreen);
              setIsLocationFetching(false);
            } else {
              setIsLocationFetching(false);
              console.log("Error in updating longitude", result.error);
            }
          });
        } else {
          setIsLocationFetching(false);
          console.log("Error in updating latitude", res.error);
        }
      });
    }
  };

  const skipToProfileNameScreen = () => {
    navigation.navigate(ScreenNames.ProfileNameScreen);
  };

  const hideInfoModal = () => {
    setInfoModalVisible(false);
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    footerView,
    skipText,
    navigationText,
    iconView,
    navigationWrapper,
    contentWrapper,
    contentItemWrapper,
    contentText,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <ProfileProgressBarSection />
        <TouchableOpacity
          style={navigationWrapper}
          onPress={() => navigation.goBack()}
        >
          <IconF
            style={iconView}
            name={"chevron-left"}
            size={20}
            color={Colors.primary600}
          />
          <Text style={navigationText}>Back</Text>
        </TouchableOpacity>
        <View style={headingWrapper}>
          <Text style={heading}>
            Share your location to find nearby matches!
          </Text>
          <Text style={subHeading}>
            Sharing location is optional but beneficial;
          </Text>
        </View>
        <View style={contentWrapper}>
          <View style={contentItemWrapper}>
            <IconF name={"check"} size={18} color={Colors.secondary000} />
            <Text style={contentText}>Connect with nearby people</Text>
          </View>
          <View style={contentItemWrapper}>
            <IconF name={"check"} size={18} color={Colors.secondary000} />
            <Text style={contentText}>Focus on local matches</Text>
          </View>
          <View style={contentItemWrapper}>
            <IconF name={"check"} size={18} color={Colors.secondary000} />
            <Text style={contentText}>Discover date spots and activities</Text>
          </View>
          <Text style={subHeading}>
            We'll only share your nearest city, not your exact location.
          </Text>
        </View>
        <View style={footerView}>
          <View>
            <DButton
              title="Allow Location"
              onPress={() => {
                setIsLocationFetching(true);
                setInfoModalVisible(true);
              }}
              isPrimary
              isLoading={isLocationFetching}
            />
            <Text style={skipText} onPress={skipToProfileNameScreen}>
              No Thanks!
            </Text>
          </View>
        </View>
        <InfoModal
          visible={infoModalVisible}
          hideModal={hideInfoModal}
          onPressButton={navigateToProfileName}
        />
      </View>
    </View>
  );
};

export default ShareLocationScreen;
