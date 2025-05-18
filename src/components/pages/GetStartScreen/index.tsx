import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import {
  Alert,
  BackHandler,
  Dimensions,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { FC, useEffect } from "react";
import LinearGradient from "react-native-linear-gradient";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import ExitApp from "react-native-exit-app";
import { FontSize } from "../../../../globalStyles";

const GetStartScreen: FC = () => {
  const { height } = Dimensions.get("screen");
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
    gradientView,
  } = styles(height);

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.GetStartScreen>["navigation"]
    >();

  const exitApp = () => {
    if (Platform.OS === "android") {
      BackHandler.exitApp();
    } else if (Platform.OS === "ios") {
      ExitApp.exitApp();
    }
  };

  useEffect(() => {
    const backAction = () => {
      Alert.alert("Exit App", "Are you sure you want to exit the app?", [
        { text: "No", style: "cancel", onPress: () => {} },
        {
          text: "Yes",
          style: "destructive",
          onPress: () => exitApp(),
        },
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const onPressLogIn = () => {
    navigation.navigate(ScreenNames.LogInScreen);
  };

  const onPressSignUp = () => {
    navigation.navigate(ScreenNames.SignUpScreen);
  };

  return (
    <LinearGradient
      colors={["#330000", "#8E0000", "#FF0000"]}
      locations={[0.1977, 0.5991, 0.9886]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={gradientView}
    >
      <View style={innerContainer}>
        <View style={[collageImageView,{
          paddingTop: height > 800 ? 30 : 5,
        }]}>
          <Image
            style={collageImage}
            resizeMode={height > 800 ? "contain" : "contain"}
            source={require("../../../assets/newBrand/get_start_collage.png")}
          />
        </View>
        <View style={headingAndDescription}>
          <Text style={heading}>KumKum</Text>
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

        <View style={{
          paddingBottom: 20,
        }}>
          <Text
            style={{
              color: "#fff",
             fontSize: FontSize.sizeXS,
              textAlign: "center",
              marginTop: 10,
            }}
          >
            Made In Jaffna
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default GetStartScreen;
