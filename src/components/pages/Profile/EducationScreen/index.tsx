import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { BackHandler, Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import {
  updateEducation,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import { Screens } from "../../../../dataTypes";
import { profilePercentage } from "../../../../utils/profilePercentage";

const EducationScreen: FC = () => {
  const { setSkipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EducationScreen>["navigation"]
    >();

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);
  useEffect(() => {
    const backAction = () => {
      console.log("Back Action");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [checked, setChecked] = useState("");
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);
  const navigateToCareerScreen = async () => {
    await updateSignUp(Screens.CareerScreen);
    navigation.navigate(ScreenNames.CareerScreen);
  };

  const onPressNext = async () => {
    if (!checked) return;

    try {
      setButtonLoading(true);
      const res = await updateEducation(checked);

      if (res.error) {
        console.log(res.error);
        return;
      }

      setSkipStep(false);
      // await updateProfilePercentage(6);

      await navigateToCareerScreen();
    } catch (error) {
      console.error(error);
    } finally {
      setButtonLoading(false);
    }
  };

  const skipToCareer = () => {
    setSkipStep(true);
    navigateToCareerScreen();
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    skipText,
  } = styles();

  const goBack = async () => {
    await updateProfilePercentageValue(false, 5);
    await updateSignUp(Screens.ProfilePictureMainScreen);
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
        <View style={{ flex: 1 }}>
          <ProfileProgressBarSection progress={1} />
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
        <View style={headingWrapper}>
          <Text style={heading}>
            Matches love education! Add your highest education.
          </Text>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="School"
              status={checked === "School" ? "checked" : "unchecked"}
              onPress={() => setChecked("School")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>School Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Vocational"
              status={checked === "Vocational" ? "checked" : "unchecked"}
              onPress={() => setChecked("Vocational")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Vocational/Technical Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Diploma"
              status={checked === "Diploma" ? "checked" : "unchecked"}
              onPress={() => setChecked("Diploma")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Diploma/Certificate Course</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Bachelor's"
              status={checked === "Bachelor's" ? "checked" : "unchecked"}
              onPress={() => setChecked("Bachelor's")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Bachelor's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Master's"
              status={checked === "Master's" ? "checked" : "unchecked"}
              onPress={() => setChecked("Master's")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Master's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Doctoral"
              status={checked === "Doctoral" ? "checked" : "unchecked"}
              onPress={() => setChecked("Doctoral")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Doctoral Degree</Text>
          </View>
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
            <DButton
              title="Next"
              onPress={onPressNext}
              isPrimary
              isLoading={buttonLoading}
              isDisabled={!checked}
            />
            <Text style={skipText} onPress={skipToCareer}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EducationScreen;
