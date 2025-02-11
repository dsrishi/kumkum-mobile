import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  BackHandler,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getProfilePercentage,
  getUploadedPictures,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import IconE from "react-native-vector-icons/Entypo";
import IconF from "react-native-vector-icons/Feather";
import { ProfilePictureType, Screens } from "../../../../../dataTypes";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import ProfileSuccessModal from "../../../../ui/organisms/ProfileSuccessModal";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const BioShareDetailsScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.BioShareDetailsScreen>["navigation"]
    >();

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('beforeRemove', (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  useEffect(() => {
    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [visibleSuccessModal, setVisibleSuccessModal] = useState(false);
  const [profilePercentage, setProfilePercentage] = useState<number>(0);
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );

  const getProfilePercentageData = async () => {
    await getProfilePercentage().then((res) => {
      if (res.error) {
        console.log("Error in getting profile percentage", res.error);
      } else {
        if (res.data) {
          setProfilePercentage(res.data[0].profilePercentage || 0);
        }
      }
    });
  };

  const navigateToConfirmBioScreen = async () => {
    await updateSignUp(Screens.ConfirmBioScreen);
    navigation.navigate(ScreenNames.ConfirmBioScreen);
  };

  const onPressConfirm = () => {
    navigateToConfirmBioScreen();
  };

  const hideSuccessModal = () => {
    setVisibleSuccessModal(false);
  };

  // const navigateToMainProfile = () => {
  //   navigation.navigate(ScreenNames.MainProfileScreen);
  // };

  // const fetchUploadPictures = async () => {
  //   await getUploadedPictures().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else {
  //       setUploadPictures(res.data || []);
  //     }
  //   });
  // };

  // useEffect(() => {
  //   fetchUploadPictures();
  //   getProfilePercentageData();
  // }, []);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    navigationWrapper,
    navigationText,
    iconView,
    skipText,
    infoText,
    bulletedInfoText,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        {/* <View style={{ flex: 1 }}>
          <ProfileProgressBarSection progress={3} />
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
        </View> */}
        <View style={headingWrapper}>
          <Text style={heading}>
            What We Share with the AI to Craft Your Perfect Bio?
          </Text>
        </View>
        <View
          style={{ flex: 6, paddingBottom: Platform.OS === "ios" ? 30 : 60 }}
        >
          <ScrollView>
            <View>
              <Text style={infoText}>
                To create a bio that truly reflects you and attracts compatible
                matches, we use AI to help personalize it. Here's what
                information we securely share with our AI assistant to customize
                your bio (only if you've provided these details so far):
              </Text>
              <View style={{ paddingTop: 10, flexDirection: "row" }}>
                <IconE
                  name={"dot-single"}
                  size={20}
                  color={Colors.primary300}
                />
                <Text style={bulletedInfoText}>
                  Your Preferences: Who you're looking for (gender and preferred
                  gender), your educational background and current career path,
                  and the type of relationship you're seeking.
                </Text>
              </View>
              <View style={{ paddingTop: 10, flexDirection: "row" }}>
                <IconE
                  name={"dot-single"}
                  size={20}
                  color={Colors.primary300}
                />
                <Text style={bulletedInfoText}>
                  Lifestyle Insights: Your workout habits and body shape
                  (optional, but can help tailor your bio to attract like-minded
                  individuals)
                </Text>
              </View>
              <View style={{ paddingTop: 10, flexDirection: "row" }}>
                <IconE
                  name={"dot-single"}
                  size={20}
                  color={Colors.primary300}
                />
                <Text style={bulletedInfoText}>
                  Habits and Vices: Whether you enjoy a drink or prefer to
                  abstain, and if smoking is a dealbreaker for you.
                </Text>
              </View>
              <View style={{ paddingTop: 10, flexDirection: "row" }}>
                <IconE
                  name={"dot-single"}
                  size={20}
                  color={Colors.primary300}
                />
                <Text style={bulletedInfoText}>
                  Interests and Passions: What you love to do with your free
                  time (weekend getaways, relaxation methods, outdoor
                  activities), your favorite movie genres and cuisines, and any
                  causes you're passionate about.
                </Text>
              </View>
              <Text style={[infoText, { paddingTop: 10 }]}>
                By sharing these details, our AI assistant can craft a bio that
                showcases your unique personality and what makes you tick. It
                will highlight your interests and values, making it easier for
                potential matches to connect with you on a deeper level.
                Remember, you're always in control - you can choose what
                information you share!
              </Text>
            </View>
          </ScrollView>
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton title="Ok, Got it" onPress={onPressConfirm} isPrimary />
          </View>
        </View>
        {/* <ProfileSuccessModal
          profileImage={uploadPictures[uploadPictures.length - 1]?.blobUrl}
          profilePercentage={profilePercentage}
          visible={visibleSuccessModal}
          hideModal={hideSuccessModal}
          onPressButton={navigateToConfirmBioScreen}
        /> */}
      </View>
    </View>
  );
};

export default BioShareDetailsScreen;
