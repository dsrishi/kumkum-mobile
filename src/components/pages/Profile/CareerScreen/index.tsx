import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import {
  updateCareer,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import { Screens } from "../../../../dataTypes";
import { profilePercentage } from "../../../../utils/profilePercentage";
import { validateInputs } from "../../../../utils/wordcheck";
import { useToast } from "react-native-toast-notifications";
import { KeyboardHiddenContent } from "../../../../helpers/Utils/KeyboardHiddenWrapper";

const CareerScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.CareerScreen>["navigation"]
    >();
  const toast = useToast();

  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [career, setCareer] = useState<string>("");
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const navigateToReligionScreen = async () => {
    await updateSignUp(Screens.SelectReligionScreen);
    navigation.navigate(ScreenNames.SelectReligionScreen);
  };

  const onPressNext = async () => {
    try {
      setButtonLoading(true);
      const careerValue = value === "not_listed" ? career : value;

      if (!careerValue) {
        return;
      }

      const validate = validateInputs([careerValue], toast);

      if (!validate) {
        setButtonLoading(false);
        return;
      }

      const res = await updateCareer(careerValue);
      if (res.error) {
        console.log(res.error);
        return;
      }

      if (value !== "not_listed") {
        setSkipStep(false);
      }

      // await updateProfilePercentage(5);

      await navigateToReligionScreen();
    } catch (error) {
      console.log("Error updating career:", error);
    } finally {
      setButtonLoading(false);
    }
  };

  const careerSuggestions = [
    { label: "Software Engineer", value: "Software Engineer" },
    { label: "Data Scientist", value: "Data Scientist" },
    { label: "Mechanical Engineer", value: "Mechanical Engineer" },
    { label: "Graphic Designer", value: "Graphic Designer" },
    { label: "Marketing Manager", value: "Marketing Manager" },
    { label: "Financial Analyst", value: "Financial Analyst" },
    { label: "Civil Engineer", value: "Civil Engineer" },
    { label: "Nurse Practitioner", value: "Nurse Practitioner" },
    {
      label: "Human Resources Specialist",
      value: "Human Resources Specialist",
    },
    { label: "Project Manager", value: "Project Manager" },
    { label: "My career is not listed", value: "not_listed" },
  ];

  const skipToReligion = () => {
    setSkipStep(true);
    navigateToReligionScreen();
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 5);
    }
    await updateSignUp(Screens.EducationScreen);
    navigation.goBack();
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    navigationText,
    iconView,
    contentIconView,
    contentPointsWrapper,
    contentPoint,
    contentText,
    skipText,
    dropdown,
    icon,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
    inputWrapper,
  } = styles();
  return (
    <ImageBackground
      source={require("../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 10 }}>
        <ProfileProgressBarSection progress={1} />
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
            Let's highlight your career to really shine!
          </Text>
          <Text style={subHeading}>Here are some quick tips:</Text>
        </View>
      </View>
      <ScrollView
        style={contentPointsWrapper}
        contentContainerStyle={{
          flexGrow: 1,
        }}
      >
        <View style={contentPointsWrapper}>
          <View style={contentPoint}>
            <Text>👋</Text>
            <Text style={contentText}>It’s a great Conversation starter!</Text>
          </View>
          <View style={contentPoint}>
            <Text>🙋</Text>
            <Text style={contentText}>
              Help you connect with people who share similar career paths.
            </Text>
          </View>
        </View>
        <View style={{ flex: 3 }}>
          <Dropdown
            style={dropdown}
            placeholderStyle={placeholderStyle}
            selectedTextStyle={selectedTextStyle}
            inputSearchStyle={inputSearchStyle}
            containerStyle={dropDownContainer}
            itemTextStyle={dropDownText}
            iconStyle={iconStyle}
            activeColor={Colors.primary600}
            data={careerSuggestions}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={"Select your career"}
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(item) => {
              setValue(item.value);
              setIsFocus(false);
            }}
          />
          {value && value === "not_listed" ? (
            <View style={inputWrapper}>
              <DTextInput
                placeholder="Type your career"
                placeholderTextColor={Colors.primary600}
                onChangeText={(text) => setCareer(text)}
              />
            </View>
          ) : null}
        </View>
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
              title="Next"
              onPress={onPressNext}
              isPrimary
              isDisabled={buttonLoading}
              isLoading={buttonLoading}
            />
            <Text style={skipText} onPress={skipToReligion}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </KeyboardHiddenContent>
    </ImageBackground>
  );
};

export default CareerScreen;
