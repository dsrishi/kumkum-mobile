import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import QuestionSection from "../../../ui/molecules/QuestionSection";
import { quickPicksQuestionList } from "../../../../constants";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const QuickPicksScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.QuickPicksScreen>["navigation"]
    >();

  const [selectedOptions, setSelectedOptions] = useState<{}>({});

  const navigateToFavouritesScreen = () => {
    navigation.navigate(ScreenNames.FavouriteScreen);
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
          <Text style={heading}>Just a few more quick picks!</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text>🕵️‍♀️</Text>
            <Text style={subHeading}>
              Remember, the more you share, the better your matches!
            </Text>
          </View>
        </View>
        <View style={{ flex: 5 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ paddingBottom: 60 }}>
              <QuestionSection
                data={quickPicksQuestionList}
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
                  onPress={navigateToFavouritesScreen}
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

export default QuickPicksScreen;
