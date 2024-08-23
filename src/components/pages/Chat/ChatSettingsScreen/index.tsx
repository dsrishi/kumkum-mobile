import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";

import CircularProgressBar from "../../../ui/molecules/CircularProgressBar";
import { Colors } from "../../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import ProfileDetailsSection from "../../../ui/molecules/ProfileDetailsSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ChatSettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatSettingsScreen>["navigation"]
    >();
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    profileImageSection,
    profileNameText,
    profileDetailsSection,
    navigationText,
    iconView,
    navigationWrapper,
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
            <Text style={navigationText}>Back to Chat</Text>
          </TouchableOpacity>
        </View>
        <View style={profileImageSection}>
          <View style={{ alignSelf: "center" }}>
            <CircularProgressBar
              progress={35}
              size={100}
              imageSource={{
                uri: require("../../../../assets/profile_card_preview.png"),
              }}
            />
          </View>
          <Text style={profileNameText}>Samir_P99</Text>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1, bottom: 80, marginTop: -80 }}
        >
          <View style={profileDetailsSection}>
            {/* <ProfileDetailsSection profileDetails={} /> */}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default ChatSettingsScreen;
