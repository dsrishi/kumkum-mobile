import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import { FC } from "react";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const MatchScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.MatchScreen>["navigation"]
    >();

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    footerView,
    skipText,
    navigationText,
    iconView,
    navigationWrapper,
    bamText,
    matchContentsWrapper,
    matchCard,
    matchCardInner,
    cardImage,
    cardNameText,
    cardYrsText,
    matchCard2,
    matchCardInner2,
    matchPercentageText,
    cardTextWrapper,
    heartIconWrapper,
    percentageTextWrapper,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <TouchableOpacity style={navigationWrapper}>
          <IconI
            style={iconView}
            name={"arrow-undo-circle-outline"}
            size={20}
            color={Colors.primary600}
          />
          <Text style={navigationText}>Undo</Text>
        </TouchableOpacity>
        <View style={headingWrapper}>
          <Text style={bamText}>Bam! 🎉</Text>
          <Text style={heading}>It's a Match!</Text>
          <Text style={subHeading}>
            Start a conversation within 24 hours before this Match disappears!
          </Text>
        </View>
        <View style={matchContentsWrapper}>
          <View style={matchCard}>
            <View style={matchCardInner}>
              <Image
                style={cardImage}
                resizeMode="cover"
                source={require("../../../assets/profile_card_preview.png")}
              />
              <View
                style={{
                  position: "absolute",
                  flexDirection: "row",
                  alignSelf: "flex-start",
                  bottom: 10,
                  paddingLeft: 10,
                }}
              >
                <Text style={cardNameText}>Vishnu_Y90</Text>
                <Text style={cardYrsText}>36yrs</Text>
              </View>
            </View>
          </View>
          <View style={matchCard2}>
            <View style={matchCardInner2}>
              <Image
                style={cardImage}
                resizeMode="cover"
                source={require("../../../assets/profile_image_preview_2.png")}
              />
              <View style={cardTextWrapper}>
                <Text style={cardNameText}>Nim_89R</Text>
                <Text style={cardYrsText}>36yrs</Text>
              </View>
              <View style={heartIconWrapper}>
                <IconI name={"heart"} size={70} color={Colors.primary000} />
              </View>
              <View style={percentageTextWrapper}>
                <Text style={matchPercentageText}>73%</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={footerView}>
          <View>
            <DButton title="Start Chatting Now" isPrimary />
            <Text
              style={skipText}
              onPress={() => {
                navigation.goBack();
              }}
            >
              May be Later
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default MatchScreen;
