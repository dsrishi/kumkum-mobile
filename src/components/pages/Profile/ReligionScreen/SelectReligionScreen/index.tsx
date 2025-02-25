import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import {
  updateProfilePercentageValue,
  updateReligion,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../../context/globalStore";
import { Screens } from "../../../../../dataTypes";
import { profilePercentage } from "../../../../../utils/profilePercentage";
import { KeyboardHiddenContent } from "../../../../../helpers/Utils/KeyboardHiddenWrapper";

const SelectReligionScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SelectReligionScreen>["navigation"]
    >();

  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const religions = [
    { label: "Hinduism", value: "Hinduism" },
    { label: "Buddhism", value: "Buddhism" },
    { label: "Islam", value: "Islam" },
    { label: "Christianity", value: "Christianity" },
    { label: "Jainism", value: "Jainism" },
    { label: "Sikhism", value: "Sikhism" },
    { label: "Judaism", value: "Judaism" },
    { label: "Zoroastrianism", value: "Zoroastrianism" },
    { label: "Atheism/Agnosticism", value: "Atheism/Agnosticism" },
    { label: "Other", value: "Other" },
  ];

  const navigateToPreferredReligionScreen = async () => {
    await updateSignUp(Screens.PreferedReligionScreen);
    navigation.navigate(ScreenNames.PreferedReligionScreen, {
      selectedReligion: value,
    });
  };

  const onPressContinue = async () => {
    if (!value) return;

    setButtonLoading(true);
    try {
      const res = await updateReligion(value);
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setSkipStep(false);
        // await updateProfilePercentage(4);

        await navigateToPreferredReligionScreen();
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setButtonLoading(false);
    }
  };

  const skipToHoroscope = () => {
    setSkipStep(true);
    navigation.navigate(ScreenNames.HoroscopeDetailsScreen);
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 5);
    }
    await updateSignUp(Screens.CareerScreen);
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
      source={require("../../../../../assets/splash_gradient.png")}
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
            We celebrate all faiths and backgrounds! Tell us about your
            religion.
          </Text>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={{
          paddingTop: "5%",
          flexGrow: 1,
        }}
      >
        <View style={contentPointsWrapper}>
          <View style={contentPoint}>
            <IconF
              style={contentIconView}
              name={"sun"}
              size={18}
              color={Colors.secondary200}
            />
            <Text style={contentText}>
              Sharing your religion can help you connect with others who share
              your beliefs.
            </Text>
          </View>
        </View>
        <View style={{ flex: 5 }}>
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
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={"Select your religion"}
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(item) => {
              setValue(item.value);
              setIsFocus(false);
            }}
          />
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
              onPress={onPressContinue}
              isPrimary
              isLoading={buttonLoading}
              isDisabled={buttonLoading}
            />
            <Text style={skipText} onPress={skipToHoroscope}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </KeyboardHiddenContent>
    </ImageBackground>
  );
};

export default SelectReligionScreen;
