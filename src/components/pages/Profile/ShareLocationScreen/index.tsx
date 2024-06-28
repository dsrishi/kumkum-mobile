import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import InfoModal from "../../../ui/organisms/InfoModal";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ShareLocationScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ShareLocationScreen>["navigation"]
    >();

  const [infoModalVisible, setInfoModalVisible] = useState<boolean>(false);

  const navigateToProfileName = () => {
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
                setInfoModalVisible(true);
              }}
              isPrimary
            />
            <Text style={skipText}>No Thanks!</Text>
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
