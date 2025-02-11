import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import {
  updateLatitude,
  updateLongitude,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import InfoModal from "../../../ui/organisms/InfoModal";
import { LocationType, Screens } from "../../../../dataTypes";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { fetchLocation } from "../../../../helpers/LocationHelper/LocationHelper";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import requestLocationPermission from "../../../../helpers/Utils/LocationPermission";
import { requestNotificationPermission } from "../../../../helpers/NotificationsHelper/NotificationsHelper";
import { profilePercentage } from "../../../../utils/profilePercentage";

const ShareLocationScreen: FC = () => {
  const { setSkipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ShareLocationScreen>["navigation"]
    >();

  const [infoModalVisible, setInfoModalVisible] = useState<boolean>(false);
  const [isLocationFetching, setIsLocationFetching] = useState<boolean>(false);

  const navigateToProfileName = async () => {
    const access = await requestLocationPermission();

    if (access) {
      const location: LocationType = (await fetchLocation()) as LocationType;
      if (location) {
        setIsLocationFetching(true);
        updateLatitude(location.coords.latitude).then((res) => {
          if (res.data) {
            updateLongitude(location.coords.longitude).then(async (result) => {
              if (result.data) {
                setSkipStep(false);
                await updateSignUp(Screens.ProfileNameScreen);
                // updateProfilePercentage(5);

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
    } else {
      setIsLocationFetching(false);
    }

    const notificationAccess = await requestNotificationPermission();
  };

  const skipToProfileNameScreen = async () => {
    setSkipStep(true);
    await updateSignUp(Screens.ProfileNameScreen);
    navigation.navigate(ScreenNames.ProfileNameScreen);
  };

  const hideInfoModal = () => {
    setInfoModalVisible(false);
  };

  const onHandleAllowLocation = async () => {
    setIsLocationFetching(true);
    //setInfoModalVisible(true);
    await navigateToProfileName();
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

  const goBack = async () => {
    await updateSignUp(Screens.SelectRoleScreen);
    await updateProfilePercentageValue(false, 3);
    navigation.goBack();
  };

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
        <TouchableOpacity style={navigationWrapper} onPress={goBack}>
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
              onPress={onHandleAllowLocation}
              isPrimary
              isLoading={isLocationFetching}
              isDisabled={isLocationFetching}
            />
            <Text style={skipText} onPress={skipToProfileNameScreen}>
              No Thanks!
            </Text>
          </View>
        </View>
        {/* <InfoModal
          visible={infoModalVisible}
          hideModal={hideInfoModal}
          onPressButton={navigateToProfileName}
        /> */}
      </View>
    </View>
  );
};

export default ShareLocationScreen;
