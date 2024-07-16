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

const SelectHeightScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SelectReligionScreen>["navigation"]
    >();

  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);

  const religions = [
    { label: "cm", value: "cm" },
    { label: "Inches", value: "inches" },
    { label: "Feet & Inches", value: "feetInches" },
  ];

  const navigateToQuickPicksScreen = () => {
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
        <View style={{ flex: 8, flexDirection: "row", alignSelf: "center" }}>
          <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
            <DTextInput
              placeholder={value === "feetInches" ? "Feet" : "00"}
              placeholderTextColor={Colors.primary600}
            />
          </View>
          {value === "feetInches" ? (
            <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
              <DTextInput
                placeholder={value === "feetInches" ? "Inches" : "00"}
                placeholderTextColor={Colors.primary600}
              />
            </View>
          ) : null}
          <View style={{ flex: 0.4 }}>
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
              }}
            />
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
              onPress={navigateToQuickPicksScreen}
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

export default SelectHeightScreen;
