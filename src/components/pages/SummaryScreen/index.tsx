import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Text, View } from "react-native";

import DButton from "../../ui/atoms/DButton";
import { FC } from "react";
import ImageCarousel from "../../ui/molecules/ImageCarosel";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const SummaryScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SummaryScreen>["navigation"]
    >();

  const navigateToSelectRole = () => {
    navigation.navigate(ScreenNames.SelectRoleScreen);
  };
  const { container, footerView, skipText, carouselContainer, innerContainer } =
    styles();
  return (
    <View style={container}>
      <View style={innerContainer}>
        <View style={carouselContainer}>
          <ImageCarousel />
        </View>
        <View style={footerView}>
          <View>
            <DButton
              title="Create my profile"
              onPress={() => navigateToSelectRole()}
              isPrimary
            />
            {/* <Text style={skipText}>See how it works!</Text> */}
          </View>
        </View>
      </View>
    </View>
  );
};

export default SummaryScreen;
