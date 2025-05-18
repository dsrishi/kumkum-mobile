import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useCallback, useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import {
  getUserGender,
  updateGenderPref,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Screens } from "../../../../dataTypes";
import { profilePercentage } from "../../../../utils/profilePercentage";

const GenderPreferenceScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.GenderPreferenceScreen>["navigation"]
    >();

  const [checked, setChecked] = useState("");
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);
  const navigateToBirthdayScreen = async () => {
    await updateSignUp(Screens.BirthDayScreen);
    // updateProfilePercentage(3);
    navigation.navigate(ScreenNames.BirthDayScreen);
  };

  const fetchUserGender = async () => {
    await getUserGender().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        if (res.data && res.data[0]) {
          setChecked(res.data[0].gender === "Male" ? "Female" : "Male");
        }
      }
    });
  };

  useFocusEffect(
    useCallback(() => {
      fetchUserGender();
    }, [])
  );

  const onPressNext = () => {
    if (checked) {
      setButtonLoading(true);
      updateGenderPref(checked)
        .then((res) => {
          setButtonLoading(false);
          if (res.error) {
            console.log("Error",res.error);
          } else {
            navigateToBirthdayScreen();
          }
        })
        .catch((error) => {
          setButtonLoading(false);
          console.log("Error",error);
        });
    }
  };

  const goBack = async () => {
    await updateSignUp(Screens.GenderSelectionScreen);
    await updateProfilePercentageValue(false, 3);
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
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    contentIconView,
  } = styles();
  return (
    <ImageBackground
      source={require("../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 10 }}>
        <ProfileProgressBarSection />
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
      </View>

      <ScrollView
        style={radioButtonWrapper}
        contentContainerStyle={{
          paddingTop: "25%",
          flexGrow: 1,
        }}
      >
        <View style={radioButtonItemWrapper}>
          <RadioButton.Android
            value="Male"
            status={checked === "Male" ? "checked" : "unchecked"}
            onPress={() => setChecked("Male")}
            color={Colors.primary300}
            uncheckedColor={Colors.primary600}
          />
          <Text style={radioButtonText}>Man</Text>
        </View>
        <View style={radioButtonItemWrapper}>
          <RadioButton.Android
            value="Female"
            status={checked === "Female" ? "checked" : "unchecked"}
            onPress={() => setChecked("Female")}
            color={Colors.primary300}
            uncheckedColor={Colors.primary600}
          />
          <Text style={radioButtonText}>Woman</Text>
        </View>
      </ScrollView>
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
            onPress={onPressNext}
            isPrimary
            isLoading={buttonLoading}
            isDisabled={buttonLoading}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

export default GenderPreferenceScreen;
