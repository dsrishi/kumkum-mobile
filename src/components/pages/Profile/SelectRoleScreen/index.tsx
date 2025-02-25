import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  BackHandler,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  View,
} from "react-native";
import { ProgressBar, RadioButton } from "react-native-paper";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import {
  updateRole,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { useNavigation } from "@react-navigation/native";
import { Screens } from "../../../../dataTypes";
import { profilePercentage } from "../../../../utils/profilePercentage";

const SelectRoleScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SelectRoleScreen>["navigation"]
    >();

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);
  useEffect(() => {
    const backAction = () => {
      console.log("Back Action");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [checked, setChecked] = useState("");
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const navigateToShareLocationScreen = async () => {
    await updateSignUp(Screens.SelectRoleScreen);
    // updateProfilePercentage(3);
    navigation.navigate(ScreenNames.ShareLocationScreen);
  };

  const onPressNext = async () => {
    if (checked) {
      setButtonLoading(true);
      try {
        const res = await updateRole(checked);
        if (res.error) {
          console.log("Error in updating role", res.error);
        } else {
          await navigateToShareLocationScreen();
        }
      } catch (error) {
        console.log("Error in updating role", error);
      } finally {
        setButtonLoading(false);
      }
    }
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
    <ImageBackground
      source={require("../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 20 }}>
        <ProfileProgressBarSection />
        <View style={headingWrapper}>
          <Text style={heading}>Let's Find the Perfect Match!</Text>
          <Text style={subHeading}>For whom are you looking for a match?</Text>
        </View>
      </View>
      <ScrollView
        style={radioButtonWrapper}
        contentContainerStyle={{
          paddingTop: "35%",
          flexGrow: 1,
        }}
      >
        <View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="MySelf"
              status={checked === "MySelf" ? "checked" : "unchecked"}
              onPress={() => setChecked("MySelf")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>For Myself</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Friend"
              status={checked === "Friend" ? "checked" : "unchecked"}
              // onPress={() => setChecked("Friend")}
              onPress={() => {}}
              color={Colors.primary300}
              uncheckedColor={Colors.primary400}
            />
            <Text style={radioButtonText}>For a Family Member or Friend</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="MatchBroker"
              status={checked === "MatchBroker" ? "checked" : "unchecked"}
              //onPress={() => setChecked("MatchBroker")}
              onPress={() => {}}
              color={Colors.primary300}
              uncheckedColor={Colors.primary400}
            />
            <Text style={radioButtonText}>I am a Match Broker</Text>
          </View>
        </View>
      </ScrollView>
      <View style={footerView}>
        <View>
          <DButton
            title="Next"
            onPress={() => onPressNext()}
            isPrimary
            isLoading={buttonLoading}
            isDisabled={buttonLoading}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

export default SelectRoleScreen;
