import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const GenderPreferenceScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.GenderPreferenceScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("");
  const navigateToBirthdayScreen = () => {
    navigation.navigate(ScreenNames.BirthDayScreen);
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
    contentIconView,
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
          <ProfileProgressBarSection />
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
          <Text style={heading}>Who are you looking to connect with?</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <IconF
              style={contentIconView}
              name={"sun"}
              size={18}
              color={Colors.secondary200}
            />
            <Text style={subHeading}>
              Preferences lead to better connections.
            </Text>
          </View>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="man"
              status={checked === "man" ? "checked" : "unchecked"}
              onPress={() => setChecked("man")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Man</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="women"
              status={checked === "women" ? "checked" : "unchecked"}
              onPress={() => setChecked("women")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Women</Text>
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
              onPress={navigateToBirthdayScreen}
              isPrimary
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default GenderPreferenceScreen;
