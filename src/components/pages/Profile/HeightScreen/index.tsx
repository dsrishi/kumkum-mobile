import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  Platform,
  Pressable,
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
  updateHeight,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import { Screens } from "../../../../dataTypes";
import { profilePercentage } from "../../../../utils/profilePercentage";

const SelectHeightScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SelectHeightScreen>["navigation"]
    >();

  const [value, setValue] = useState<string>("");
  const [height, setHeight] = useState<number>(0);
  const [heightInFeet, setHeightInFeet] = useState<number>(0);
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const religions = [
    { label: "cm", value: "cm" },
    { label: "Inches", value: "inches" },
    { label: "Feet & Inches", value: "feetInches" },
  ];

  const navigateToQuickPicksScreen = async () => {
    await updateSignUp(Screens.QuickPicksScreen);
    navigation.navigate(ScreenNames.QuickPicksScreen);
  };

  const onPressNext = async () => {
    setButtonLoading(true);
    try {
      if (value === "feetInches") {
        let heightInCm = height * 30.48 + heightInFeet * 2.54;
        if (heightInCm) {
          const res = await updateHeight(heightInCm);
          if (res.error) {
            console.log("Error", res.error);
          } else {
            setSkipStep(false);
            // updateProfilePercentage(4);

            await navigateToQuickPicksScreen();
          }
        }
      } else if (value === "inches") {
        let heightInCm = height * 2.54;
        if (heightInCm) {
          const res = await updateHeight(heightInCm);
          if (res.error) {
            console.log("Error", res.error);
          } else {
            setSkipStep(false);
            // updateProfilePercentage(4);

            await navigateToQuickPicksScreen();
          }
        }
      } else {
        if (height) {
          const res = await updateHeight(height);
          if (res.error) {
            console.log("Error", res.error);
          } else {
            setSkipStep(false);
            // updateProfilePercentage(4);

            await navigateToQuickPicksScreen();
          }
        }
      }
    } finally {
      setButtonLoading(false);
    }
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 5);
    }
    await updateSignUp(Screens.HoroscopeMainScreen);
    navigation.goBack();
  };

  const skipToQuickPicks = () => {
    setSkipStep(true);
    navigation.navigate(ScreenNames.QuickPicksScreen);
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
          <TouchableOpacity style={navigationWrapper} onPress={goBack}>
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
          <Text style={heading}>How tall are you?</Text>
        </View>
        <View style={contentPointsWrapper}>
          <Text style={contentText}>
            Knowing your height helps us suggest compatible matches (it's just
            one factor, though)
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={subHeading}>Enter your Height</Text>
        </View>
        <Pressable
          onPress={Keyboard.dismiss}
          style={{ flex: 8, flexDirection: "row", alignSelf: "center" }}
        >
          <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
            <DTextInput
              placeholder={value === "feetInches" ? "Feet" : "00"}
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => {
                setHeight(Number(text));
              }}
            />
          </View>
          {value === "feetInches" ? (
            <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
              <DTextInput
                placeholder={value === "feetInches" ? "Inches" : "00"}
                placeholderTextColor={Colors.primary600}
                onChangeText={(text) => {
                  setHeightInFeet(Number(text));
                }}
              />
            </View>
          ) : null}
          <View
            style={{ flex: 0.4, paddingTop: Platform.OS === "ios" ? 0 : 11 }}
          >
            <Dropdown
              style={dropdown}
              placeholderStyle={placeholderStyle}
              selectedTextStyle={selectedTextStyle}
              inputSearchStyle={inputSearchStyle}
              containerStyle={dropDownContainer}
              itemTextStyle={dropDownText}
              iconStyle={iconStyle}
              activeColor={Colors.primary600}
              data={religions}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={value || "cm"}
              value={value}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={(item) => {
                setValue(item.value);
                setIsFocus(false);
                setHeight(0);
                setHeightInFeet(0);
              }}
            />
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
              title="Next"
              onPress={onPressNext}
              isPrimary
              isLoading={buttonLoading}
              isDisabled={buttonLoading}
            />
            <Text style={skipText} onPress={skipToQuickPicks}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SelectHeightScreen;
