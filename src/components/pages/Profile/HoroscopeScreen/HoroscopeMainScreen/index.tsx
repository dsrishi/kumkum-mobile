import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { profilePercentage } from "../../../../../utils/profilePercentage";

const HoroscopeMainScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.HoroscopeMainScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("");

  const navigateToDetailsScreen = () => {
    navigation.navigate(ScreenNames.HoroscopeDetailsScreen);
  };
  const navigateToHeightScreen = () => {
    navigation.navigate(ScreenNames.SelectHeightScreen);
  };

  const onPressNext = async () => {
    if (checked === "dontBelieve") {
      navigateToHeightScreen();
    } else {
      navigateToDetailsScreen();
    }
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
    contentText,
    skipText,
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
          <Text style={heading}>Let the universe guide your love life!</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text style={{ paddingTop: 5 }}>🧚</Text>
            <Text style={contentText}>
              Share your thoughts on horoscope matching to explore this feature
              further. Read more
            </Text>
          </View>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="dontBelieve"
              status={checked === "dontBelieve" ? "checked" : "unchecked"}
              onPress={() => setChecked("dontBelieve")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>I don't believe in horoscopes</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="stronglyBelieve"
              status={checked === "stronglyBelieve" ? "checked" : "unchecked"}
              onPress={() => setChecked("stronglyBelieve")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>
              I strongly believe in horoscopes
            </Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="notSure"
              status={checked === "notSure" ? "checked" : "unchecked"}
              onPress={() => setChecked("notSure")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>
              I am not sure, let's give it a try
            </Text>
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
            <DButton title="Next" onPress={onPressNext} isPrimary />
            <Text style={skipText} onPress={navigateToHeightScreen}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HoroscopeMainScreen;
