import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useCallback, useEffect, useState } from "react";
import {
  BackHandler,
  Image,
  ImageBackground,
  Keyboard,
  LogBox,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { GET_AI_GENERATED_BIO } from "../../../../../graphQl/AiBioQueries/generateBio";
import IconF from "react-native-vector-icons/Feather";
import IconI from "react-native-vector-icons/Ionicons";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import {
  checkBio,
  getProfilePercentage,
  getUploadedPictures,
  updateBio,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import useGqlQuery from "../../../../../graphQl/useGqlQuery";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { ProfilePictureType, Screens } from "../../../../../dataTypes";
import ProfileSuccessModal from "../../../../ui/organisms/ProfileSuccessModal";
import { profilePercentage } from "../../../../../utils/profilePercentage";
import { KeyboardHiddenContent } from "../../../../../helpers/Utils/KeyboardHiddenWrapper";
import { useKeyboard } from "@react-native-community/hooks";
import { useGlobalContext } from "../../../../../context/globalStore";
import { validateInputs } from "../../../../../utils/wordcheck";
import { useToast } from "react-native-toast-notifications";
LogBox.ignoreLogs(["Sending `onAnimatedValueUpdate`"]);
const ConfirmBioScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ConfirmBioScreen>["navigation"]
    >();

  useEffect(() => {
    console.log("Navigation mounted:", navigation);
    return () => console.log("Navigation unmounted:", navigation);
  }, []);
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  // useEffect(() => {
  //   const backAction = () => {
  //     console.log("Back Action");
  //     return true;
  //   };

  //   const backHandler = BackHandler.addEventListener(
  //     "hardwareBackPress",
  //     backAction
  //   );

  //   return () => backHandler.remove();
  // }, []);

  //   return () => backHandler.remove();
  // }, []);
  useEffect(() => {
    const unsubscribe = navigation.addListener("state", (e) => {
      console.log("Navigation state changed:", e);
    });

    return unsubscribe;
  }, [navigation]);
  const toast = useToast();
  const keyboard = useKeyboard();
  const [generatedBio, setGeneratedBio] = useState<string>("");
  const [isInfoVisible, setIsInfoVisible] = useState<boolean>(false);
  const [visibleSuccessModal, setVisibleSuccessModal] = useState(false);
  const [profilePer, setProfilePer] = useState<number>(0);
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);
  const { handleFetchUserData } = useGlobalContext();
  // const navigateToShareDetailsScreen = () => {
  //   navigation.navigate(ScreenNames.BioShareDetailsScreen);
  // };

  const navigateToShareDetailsScreen = () => {
    try {
      setVisibleSuccessModal(false);
      handleFetchUserData();
      navigation.push(ScreenNames.MainProfileScreen);
    } catch (e) {
      console.log("Navigation Error", e);
    }
  };

  // useEffect(() => {
  //   setTimeout(() => {
  //     setIsInfoVisible(false);
  //   }, 5000);
  // }, []);
  // useFocusEffect(
  //   useCallback(() => {
  //     setTimeout(() => {
  //       setIsInfoVisible(false);
  //     }, 5000);
  //   }, [])
  // );

  const { data: AiGeneratedBio, loading } = useGqlQuery(GET_AI_GENERATED_BIO, {
    variables: {
      bio: generatedBio ? generatedBio : "",
    },
  });

  const onPressAiGenerate = () => {
    if (AiGeneratedBio?.generateBio?.data) {
      setGeneratedBio("");
      setGeneratedBio(AiGeneratedBio.generateBio.data);
    }
    setIsInfoVisible(false);
  };

  const handleText = (text: string) => {
    setGeneratedBio(text);
  };

  const generateBioDropDown = () => {
    setIsInfoVisible(!isInfoVisible);
  };

  const onPressContinue = async () => {
    try {
      setButtonLoading(true);
      // First check if bio exists
      const { data: bioData } = await checkBio();
      const bioExists = bioData && bioData.length > 0 && bioData[0].bio;
      const validate = validateInputs([generatedBio], toast);
      if (!validate) {
        setButtonLoading(false);
        return;
      }
      // Update bio
      const { error } = await updateBio(generatedBio);
      if (error) {
        console.log("Error", error);
      } else {
        if (!bioExists) {
          await updateSignUp(Screens.MainProfileScreen);
          const data = await profilePercentage();
          setProfilePer(data!);
        }
      }
    } catch (e) {
      console.log("Error", e);
    } finally {
      setButtonLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (profilePer !== 0) {
        setVisibleSuccessModal(true);
      }
    }, [profilePer])
  );

  const fetchUploadPictures = async () => {
    await getUploadedPictures().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setUploadPictures(res.data || []);
      }
    });
  };

  const getProfilePercentageData = async () => {
    await getProfilePercentage().then((res) => {
      if (res.error) {
        console.log("Error in getting profile percentage", res.error);
      } else {
        if (res.data) {
          setProfilePer(res.data[0].profilePercentage || 0);
        }
      }
    });
  };

  // useEffect(() => {
  //   fetchUploadPictures();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      fetchUploadPictures();
    }, [])
  );

  const hideSuccessModal = () => {
    setVisibleSuccessModal(false);
  };

  const skipScreen = async () => {
    await updateSignUp(Screens.MainProfileScreen);
    const data = await profilePercentage();
    setProfilePer(data!);
  };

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
    addImageWrapper,
    addImageInnerWrapper,
    maxWordCountText,
    aiButtonWrapper,
    hoverInfoWrapper,
    hoverInfoText,
    hoverInfoIconWrapper,
  } = styles();
  return (
    <ImageBackground
      source={require("../../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 10 }}>
        <ProfileProgressBarSection progress={2} />
        {/* <TouchableOpacity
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
          </TouchableOpacity> */}

        <Pressable style={headingWrapper} onPress={Keyboard.dismiss}>
          <Text style={heading}>
            You're almost done! Let's create a bio that stands out.
          </Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={{
          paddingTop: "35%",
          flexGrow: 1,
        }}
      >
        <Pressable style={{ flex: 5 }} onPress={Keyboard.dismiss}>
          <View style={addImageWrapper}>
            <View
              style={{
                flexDirection: "column",
                justifyContent: "flex-end",
                alignItems: "flex-end",
                marginBottom: 10,
              }}
            >
              <TouchableOpacity
                style={[
                  aiButtonWrapper,
                  {
                    alignSelf: "flex-end",
                    marginTop: keyboard?.keyboardShown ? "10%" : 0,
                  },
                ]}
                onPress={generateBioDropDown}
              >
                <IconI
                  style={{ padding: 10 }}
                  name="sparkles-outline"
                  size={15}
                  color={Colors.primary300}
                />
              </TouchableOpacity>
              {isInfoVisible ? (
                <TouchableOpacity
                  style={hoverInfoWrapper}
                  onPress={onPressAiGenerate}
                >
                  <View style={{ alignSelf: "center" }}>
                    <Text style={hoverInfoText}>Generate with AI</Text>
                  </View>
                  <View style={hoverInfoIconWrapper}>
                    <IconI
                      style={{ padding: 5 }}
                      name="information"
                      size={15}
                      color={Colors.secondary300}
                    />
                  </View>
                </TouchableOpacity>
              ) : (
                <View
                  style={{
                    padding: 5,
                    height: 46,
                  }}
                />
              )}
            </View>

            <TextInput
              style={[
                addImageInnerWrapper,
                {
                  textAlignVertical: "top",
                },
              ]}
              onChangeText={handleText}
              textAlign="left"
              multiline
              value={generatedBio}
              placeholder="Type your bio"
              placeholderTextColor={Colors.primary600}
              maxLength={250}
            />
            <Text style={maxWordCountText}>(Max: 250 Characters)</Text>
          </View>
        </Pressable>
      </ScrollView>

      <KeyboardHiddenContent>
        <View
          style={{
            // bottom: 0,
            // position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton
              title="Looks good, Continue"
              onPress={onPressContinue}
              isPrimary
              isDisabled={buttonLoading}
              isLoading={buttonLoading}
            />
            <Text style={skipText} onPress={skipScreen}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </KeyboardHiddenContent>

      <ProfileSuccessModal
        profileImage={uploadPictures[uploadPictures.length - 1]?.blobUrl}
        profilePercentage={profilePer}
        visible={visibleSuccessModal}
        hideModal={hideSuccessModal}
        onPressButton={navigateToShareDetailsScreen}
      />
    </ImageBackground>
  );
};

export default ConfirmBioScreen;
