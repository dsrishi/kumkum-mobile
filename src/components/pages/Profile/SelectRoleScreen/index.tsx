import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, View } from "react-native";
import { ProgressBar, RadioButton } from "react-native-paper";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const SelectRoleScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SelectRoleScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("first");

  const navigateToShareLocationScreen = () => {
    navigation.navigate(ScreenNames.ShareLocationScreen);
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    subHeading,
    headingWrapper,
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    footerView,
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
        <ProfileProgressBarSection />
        <View style={headingWrapper}>
          <Text style={heading}>Let's Find the Perfect Match!</Text>
          <Text style={subHeading}>For whom are you looking for a match?</Text>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="ForMyself"
              status={checked === "ForMyself" ? "checked" : "unchecked"}
              onPress={() => setChecked("ForMyself")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>For Myself</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="familyMember"
              status={checked === "familyMember" ? "checked" : "unchecked"}
              onPress={() => setChecked("familyMember")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>For a Family Member or Friend</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="broker"
              status={checked === "broker" ? "checked" : "unchecked"}
              onPress={() => setChecked("broker")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>I am a Match Broker</Text>
          </View>
        </View>
        <View style={footerView}>
          <View>
            <DButton
              title="Create my profile"
              onPress={() => navigateToShareLocationScreen()}
              isPrimary
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default SelectRoleScreen;
