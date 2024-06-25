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

const GenderSelectionScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.GenderSelectionScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("first");

  const navigateToGenderPreferenceScreen = () => {
    navigation.navigate(ScreenNames.GenderPreferenceScreen);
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
          <Text style={heading}>Tell us a little more about yourself!</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <IconF
              style={contentIconView}
              name={"sun"}
              size={18}
              color={Colors.secondary200}
            />
            <Text style={subHeading}>Gender helps us match you right.</Text>
          </View>
        </View>
        <View style={radioButtonWrapper}>
          <View style={{ paddingBottom: 20 }}>
            <Text style={subHeading}>I am a,</Text>
          </View>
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
              onPress={navigateToGenderPreferenceScreen}
              isPrimary
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default GenderSelectionScreen;
