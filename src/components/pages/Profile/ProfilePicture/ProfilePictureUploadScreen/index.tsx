import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ProfilePictureUploadScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfilePictureUploadScreen>["navigation"]
    >();
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    addImageIconView,
    addImageIconWrapper,
    addImageWrapper,
    addImageInnerWrapper,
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
          <ProfileProgressBarSection />
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Looking good!</Text>
          <Text style={subHeading}>
            More photos lead to more connections. Add more photos now!
          </Text>
        </View>

        <View style={addImageWrapper}>
          <TouchableOpacity style={addImageInnerWrapper} onPress={() => {}}>
            <View style={addImageIconWrapper}>
              <IconA
                style={addImageIconView}
                name={"plus"}
                size={18}
                color={Colors.primary300}
              />
            </View>
          </TouchableOpacity>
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
            <View>
              <DButton
                title="Continue"
                onPress={() => {
                  navigation.navigate(ScreenNames.EducationScreen);
                }}
                isPrimary
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ProfilePictureUploadScreen;
