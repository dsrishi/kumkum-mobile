import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import {
  Dimensions,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useCallback, useState } from "react";
import { MainProfileType, ProfilePictureType } from "../../../../dataTypes";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import BasicInformationSection from "../../../ui/organisms/BasicInformationSection";
import { Colors } from "../../../../../globalStyles";
import ComingSoonModal from "../../../ui/organisms/ComingSoonModal";
import DeepDivesSection from "../../../ui/organisms/DeepDivesSection";
import IconF from "react-native-vector-icons/Feather";
import ProfilePreviewModal from "../../../ui/organisms/ProfilePreviewModal";
import { ActivityIndicator, ProgressBar } from "react-native-paper";
import SparksSection from "../../../ui/organisms/SparksSection";
import styles from "./styles";
import { useGlobalContext } from "../../../../context/globalStore";
import { profilePercentage } from "../../../../utils/profilePercentage";
import { getQuestionsAndAnswers } from "../../../../services/Questionnaire/questionnaire";

const EditProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

  const route =
    useRoute<AuthStackScreenProps<ScreenNames.EditProfileScreen>["route"]>();

  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);
  const { profileData, setQutionsAndAnswers } = useGlobalContext();

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = async () => {
    setProfilePreviewVisible(true);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const fetchAllQuestionsAndAnswers = async () => {
    const result = await getQuestionsAndAnswers();
    if (result) {
      setQutionsAndAnswers(result);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAllQuestionsAndAnswers();
    }, [])
  );

  const progress: number = profileData?.profilePercentage || 0;
  const progressBarWidth: number = Dimensions.get("window").width - 50;
  const progressPadding: number =
    (progressBarWidth / 100) * progress - (progress < 10 ? 0 : 35);
  const {
    container,
    topGradientView,
    heading,
    navigationWrapper,
    navigationText,
    iconView,
    optionItemWrapper,
    optionText,
    headingContainer,
    subheading,
    progressText,
    progressBar,
    progressTextContainer,
    redDivider,
    headerRedDivider
  } = styles(progressBarWidth, progressPadding);

  const { height } = Dimensions.get("screen");
  return (
    <ImageBackground
      source={require("../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View
        style={[
          topGradientView,
          {
            paddingTop:
              height > 800 ? (Platform.OS === "ios" ? "8%" : "5%") : 0,
          },
        ]}
      >
        <View style={headingContainer}>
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

          <View>
            <TouchableOpacity
              style={optionItemWrapper}
              onPress={showProfilePreviewModal}
            >
              <IconF name="eye" size={20} color={Colors.primary600} />
              <Text style={optionText}>Preview</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            flex: height > 800 ? 2 : 3,
            justifyContent: "space-between"
          }}
        >
          <View>
            <Text style={heading}>Edit Profile</Text>
            <Text style={subheading}>Profile Completion</Text>
            <View style={{ paddingTop: 20 }}>
              <ProgressBar
                progress={progress / 100}
                style={progressBar}
                fillStyle={{ borderRadius: 4 }}
                color={Colors.primary000}
              />
              <View style={progressTextContainer}>
                <Text style={progressText}>{progress}%</Text>
              </View>
            </View>
          </View>

          <View style={headerRedDivider}></View>
        </View>
        <View style={{ flex: 8 }}>
          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
            <BasicInformationSection />
            <View style={redDivider}></View>
            <DeepDivesSection />
            <View style={redDivider}></View>
            <SparksSection />
          </ScrollView>
        </View>
        <ProfilePreviewModal
          visible={profilePreviewVisible}
          hideModal={hideProfilePreviewModal}
          profileData={profileData!}
        />
        <ComingSoonModal visible={false} onPressButton={goBack} />
      </View>
    </ImageBackground>
  );
};

export default EditProfileScreen;
