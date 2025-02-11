import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useCallback, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import {
  getReligion,
  updateProfilePercentageValue,
  updateReligionPref,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";
import { useGlobalContext } from "../../../../../context/globalStore";
import { Screens } from "../../../../../dataTypes";
import { profilePercentage } from "../../../../../utils/profilePercentage";

const PreferedReligionScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.PreferedReligionScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.PreferedReligionScreen>["route"]
    >();
  const { selectedReligion } = route.params as { selectedReligion: string };

  const [selected, setSelected] = useState<string>("");
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const getSelectedReligion = async () => {
    await getReligion().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setSelected(res.data?.religion);
      }
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (selectedReligion) {
        setSelected(selectedReligion);
      } else {
        getSelectedReligion();
      }
    }, [])
  );

  const [checked, setChecked] = useState("");
  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);

  const navigateToHoroscopeMainScreen = async () => {
    await updateSignUp(Screens.HoroscopeMainScreen);
    navigation.navigate(ScreenNames.HoroscopeMainScreen);
  };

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
    { label: "Doesn’t matter", value: "Doesn’t matter" },
  ];

  const onPressNext = async () => {
    if (!checked && !value) return;

    setButtonLoading(true);
    try {
      const selectedValue = checked || value;
      const res = await updateReligionPref(selectedValue);

      if (res.error) {
        console.log("Error", res.error);
      } else {
        setSkipStep(false);
        // await updateProfilePercentage(4);

        await navigateToHoroscopeMainScreen();
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setButtonLoading(false);
    }
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 4);
    }
    await updateSignUp(Screens.SelectReligionScreen);
    navigation.goBack();
  };

  const skipPerferedReligion = () => {
    setSkipStep(true);
    navigateToHoroscopeMainScreen();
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
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    skipText,
    dropdown,
    icon,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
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
          <Text style={heading}>
            Which religious background are you interested in connecting with?
          </Text>
        </View>
        {selected === "Other" ? (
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
        ) : (
          <View style={radioButtonWrapper}>
            <View style={radioButtonItemWrapper}>
              <RadioButton.Android
                value={selected}
                status={checked === selected ? "checked" : "unchecked"}
                onPress={() => setChecked(selected)}
                color={Colors.primary300}
                uncheckedColor={Colors.primary600}
              />
              <Text style={radioButtonText}>{selected}</Text>
            </View>
            <View style={radioButtonItemWrapper}>
              <RadioButton.Android
                value="dosentMatter"
                status={checked === "dosentMatter" ? "checked" : "unchecked"}
                onPress={() => setChecked("dosentMatter")}
                color={Colors.primary300}
                uncheckedColor={Colors.primary600}
              />
              <Text style={radioButtonText}>Doesn't Matter</Text>
            </View>
          </View>
        )}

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
              isDisabled={buttonLoading}
              isLoading={buttonLoading}
            />
            <Text style={skipText} onPress={skipPerferedReligion}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PreferedReligionScreen;
