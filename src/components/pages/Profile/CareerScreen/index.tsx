import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const CareerScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.CareerScreen>["navigation"]
    >();

  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [career, setCareer] = useState<string>("");

  const navigateToReligionScreen = () => {
    navigation.navigate(ScreenNames.SelectReligionScreen);
  };

  const careerSuggestions = [
    { label: "Software Engineer", value: "software_engineer" },
    { label: "Data Scientist", value: "data_scientist" },
    { label: "Mechanical Engineer", value: "mechanical_engineer" },
    { label: "Graphic Designer", value: "graphic_designer" },
    { label: "Marketing Manager", value: "marketing_manager" },
    { label: "Financial Analyst", value: "financial_analyst" },
    { label: "Civil Engineer", value: "civil_engineer" },
    { label: "Nurse Practitioner", value: "nurse_practitioner" },
    { label: "Human Resources Specialist", value: "hr_specialist" },
    { label: "Project Manager", value: "project_manager" },
    { label: "My career is not listed", value: "not_listed" },
  ];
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
            <DButton
              title="Next"
              onPress={navigateToReligionScreen}
              isPrimary
            />
            <Text style={skipText} onPress={() => {}}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CareerScreen;
