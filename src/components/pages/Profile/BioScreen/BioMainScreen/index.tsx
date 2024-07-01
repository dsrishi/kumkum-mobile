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

const BioScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.BioScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("");
  const navigateToConfirmBioScreen = () => {
    navigation.navigate(ScreenNames.ConfirmBioScreen);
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
          <ProfileProgressBarSection progress={2} />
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
          <Text style={heading}>You're almost done!</Text>
          <Text style={heading}>Let's create a bio that stands out.</Text>
          <Text style={contentText}>
            Choose an option to get started. You can edit the final bio
            regardless of your choice.
          </Text>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="shareData"
              status={checked === "shareData" ? "checked" : "unchecked"}
              onPress={() => setChecked("shareData")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>
              Share my data to let AI Generate a personalized bio for me.
            </Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="dontShareData"
              status={checked === "dontShareData" ? "checked" : "unchecked"}
              onPress={() => setChecked("dontShareData")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>
              Generate an inspirational bio without sharing my data.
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
            <DButton
              title="Generate Bio"
              onPress={navigateToConfirmBioScreen}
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

export default BioScreen;
