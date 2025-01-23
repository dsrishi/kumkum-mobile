import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { updateCareer, updateProfilePercentageValue, updateSignUp } from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import { Screens } from "../../../../dataTypes";

const CareerScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.CareerScreen>["navigation"]
    >();

  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [career, setCareer] = useState<string>("");

  const navigateToReligionScreen = async () => {
    await updateSignUp(Screens.SelectReligionScreen);
    navigation.navigate(ScreenNames.SelectReligionScreen);
  };

  const onPressNext = () => {
    if (value === "not_listed") {
      if (career) {
        updateCareer(career).then((res) => {
          if (res.error) {
            console.log(res.error);
          } else {
            updateProfilePercentage(5);
            navigateToReligionScreen();
          }
        });
      }
    } else {
      if (value) {
        updateCareer(value).then((res) => {
          if (res.error) {
            console.log(res.error);
          } else {
            setSkipStep(false);
            updateProfilePercentage(5);
            navigateToReligionScreen();
          }
        });
      }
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
  }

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
          <TouchableOpacity
            style={navigationWrapper}
            onPress={goBack}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>
            Let's highlight your career to really shine!
          </Text>
          <Text style={subHeading}>Here are some quick tips:</Text>
        </View>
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
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton title="Next" onPress={onPressNext} isPrimary />
            <Text style={skipText} onPress={skipToReligion}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CareerScreen;
