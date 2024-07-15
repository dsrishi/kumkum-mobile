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

const EducationScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EducationScreen>["navigation"]
    >();
  const [checked, setChecked] = useState("");
  const navigateToCareerScreen = () => {
    navigation.navigate(ScreenNames.CareerScreen);
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    skipText,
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
          <ProfileProgressBarSection progress={1} />
          {/* <TouchableOpacity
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
          </TouchableOpacity> */}
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>
            Matches love education! Add your highest education.
          </Text>
        </View>
        <View style={radioButtonWrapper}>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="school"
              status={checked === "school" ? "checked" : "unchecked"}
              onPress={() => setChecked("school")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>School Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="vocational"
              status={checked === "vocational" ? "checked" : "unchecked"}
              onPress={() => setChecked("vocational")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Vocational/Technical Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="diplomaDegree"
              status={checked === "diplomaDegree" ? "checked" : "unchecked"}
              onPress={() => setChecked("diplomaDegree")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Diploma/Certificate Course</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="bachelorDegree"
              status={checked === "bachelorDegree" ? "checked" : "unchecked"}
              onPress={() => setChecked("bachelorDegree")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Bachelor's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="masterDegree"
              status={checked === "masterDegree" ? "checked" : "unchecked"}
              onPress={() => setChecked("masterDegree")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Master's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="doctoralDegree"
              status={checked === "doctoralDegree" ? "checked" : "unchecked"}
              onPress={() => setChecked("doctoralDegree")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Doctoral Degree</Text>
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
            <DButton title="Next" onPress={navigateToCareerScreen} isPrimary />
            <Text style={skipText} onPress={() => {}}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EducationScreen;
