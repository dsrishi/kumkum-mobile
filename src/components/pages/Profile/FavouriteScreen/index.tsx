import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  favouritesQuestionList,
  quickPicksQuestionList,
} from "../../../../constants";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import QuestionSection from "../../../ui/molecules/QuestionSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const FavouriteScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.FavouriteScreen>["navigation"]
    >();

  const [selectedOptions, setSelectedOptions] = useState<{}>({});

  const navigateToGenderPreferenceScreen = () => {
    navigation.navigate(ScreenNames.GenderPreferenceScreen);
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
          <View style={{ flexDirection: "row" }}>
            <Text style={{ paddingTop: 10 }}>⏰</Text>
            <Text style={heading}>
              Almost there! Share your favorite things.
            </Text>
          </View>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text>📋</Text>
            <Text style={subHeading}>
              Feel free to choose more than one option!
            </Text>
          </View>
        </View>
        <View style={{ flex: 6 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ paddingBottom: 60 }}>
              <QuestionSection
                data={favouritesQuestionList}
                setSelection={setSelectedOptions}
              />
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
                  title="Next"
                  onPress={navigateToGenderPreferenceScreen}
                  isPrimary
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default FavouriteScreen;
