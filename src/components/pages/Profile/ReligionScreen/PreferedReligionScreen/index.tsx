import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";

const PreferedReligionScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.PreferedReligionScreen>["navigation"]
    >();
  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.PreferedReligionScreen>["route"]
    >();
  const { selectedReligion } = route.params as { selectedReligion: string };
  const [checked, setChecked] = useState("");
  const [value, setValue] = useState<string>("");
  const [isFocus, setIsFocus] = useState<boolean>(false);

  const navigateToHoroscopeMainScreen = () => {
    navigation.navigate(ScreenNames.HoroscopeMainScreen);
  };

  const religions = [
    { label: "Hinduism", value: "hinduism" },
    { label: "Buddhism", value: "buddhism" },
    { label: "Islam", value: "islam" },
    { label: "Christianity", value: "christianity" },
    { label: "Jainism", value: "jainism" },
    { label: "Sikhism", value: "sikhism" },
    { label: "Judaism", value: "judaism" },
    { label: "Zoroastrianism", value: "zoroastrianism" },
    { label: "Atheism/Agnosticism", value: "atheism_agnosticism" },
    { label: "Doesn’t matter", value: "do_not_matter" },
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
            Which religious background are you interested in connecting with?
          </Text>
        </View>
        {selectedReligion === "other" ? (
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
                value={selectedReligion}
                status={checked === selectedReligion ? "checked" : "unchecked"}
                onPress={() => setChecked(selectedReligion)}
                color={Colors.primary300}
                uncheckedColor={Colors.primary600}
              />
              <Text style={radioButtonText}>{selectedReligion}</Text>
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
              onPress={navigateToHoroscopeMainScreen}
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

export default PreferedReligionScreen;
