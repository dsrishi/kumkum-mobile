import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { FC } from "react";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const GetStartScreen: FC = () => {
  const {
    container,
    innerContainer,
    collageImageView,
    collageImage,
    headingAndDescription,
    heading,
    Description,
    buttonSetOuterView,
    buttonSetInnerView,
    ActiveButton,
    ActiveButtonText,
    disabledButton,
    disabledButtonText,
  } = styles();

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.GetStartScreen>["navigation"]
    >();

  const onPressLogIn = () => {
    navigation.navigate(ScreenNames.LogInScreen);
  };

  const onPressSignUp = () => {
    navigation.navigate(ScreenNames.SignUpScreen);
  };

  return (
    <View style={container}>
      <View style={innerContainer}>
        <View style={collageImageView}>
          <Image
            style={collageImage}
            resizeMode="cover"
            source={require("../../../assets/get_start_collage.png")}
          />
        </View>
        <View style={headingAndDescription}>
          <Text style={heading}>Everfound</Text>
          <Text style={Description}>
            The Easy and Trustworthy way to find the Love that honors Tradition!
          </Text>
        </View>
        <View style={buttonSetOuterView}>
          <View style={buttonSetInnerView}>
            <TouchableOpacity style={ActiveButton} onPress={onPressSignUp}>
              <Text style={ActiveButtonText}>Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity style={disabledButton} onPress={onPressLogIn}>
              <Text style={disabledButtonText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default GetStartScreen;
