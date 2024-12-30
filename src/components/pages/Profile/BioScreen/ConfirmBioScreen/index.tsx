import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  Pressable,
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
import { updateBio, updateSignUp } from "../../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import useGqlQuery from "../../../../../graphQl/useGqlQuery";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../../../../../dataTypes";

const ConfirmBioScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ConfirmBioScreen>["navigation"]
    >();

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      e.preventDefault(); // Prevent the default behavior
    });

    return unsubscribe;
  }, [navigation]);
  
  const [generatedBio, setGeneratedBio] = useState<string>("");
  const [isInfoVisible, setIsInfoVisible] = useState<boolean>(true);
  // const navigateToShareDetailsScreen = () => {
  //   navigation.navigate(ScreenNames.BioShareDetailsScreen);
  // };

  const navigateToMainProfile = async () => {
    await updateSignUp(Screens.MainProfileScreen);
    navigation.navigate(ScreenNames.MainProfileScreen);
  };

  useEffect(() => {
    setTimeout(() => {
      setIsInfoVisible(false);
    }, 5000);
  }, []);

  const { data: AiGeneratedBio, loading: boolean } =
    useGqlQuery(GET_AI_GENERATED_BIO);

  const onPressAiGenerate = () => {
    if (AiGeneratedBio) {
      setGeneratedBio(AiGeneratedBio.generateBio.data);
    }
  };

  const onPressContinue = async () => {
    await updateBio(generatedBio).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        updateProfilePercentage(4);
        navigateToMainProfile();
      }
    });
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
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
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
        </View>
        <Pressable style={headingWrapper} onPress={Keyboard.dismiss}>
          <Text style={heading}>
            You're almost done! Let's create a bio that stands out.
          </Text>
        </Pressable>
        <Pressable style={{ flex: 5 }} onPress={Keyboard.dismiss}>
          <View style={addImageWrapper}>
            <TouchableOpacity
              style={aiButtonWrapper}
              onPress={onPressAiGenerate}
            >
              <IconI
                style={{ padding: 10 }}
                name="sparkles-outline"
                size={15}
                color={Colors.primary300}
              />
            </TouchableOpacity>
            {isInfoVisible ? (
              <View style={hoverInfoWrapper}>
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
              </View>
            ) : null}
            <TextInput
              style={addImageInnerWrapper}
              onChangeText={(text) => {
                setGeneratedBio(text);
              }}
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
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton
              title="Looks good, Continue"
              onPress={onPressContinue}
              isPrimary
            />
            <Text style={skipText} onPress={navigateToMainProfile}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ConfirmBioScreen;
