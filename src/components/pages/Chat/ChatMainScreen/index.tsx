import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Image, Text, View } from "react-native";
import React, { FC } from "react";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import ChatMainItemList from "../../../ui/organisms/ChatMainItemList";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ChatMainScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatMainScreen>["navigation"]
    >();

  const navigateToChat = () => {
    navigation.navigate(ScreenNames.ChatScreen);
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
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
        <View style={headingWrapper}>
          <Text style={heading}>Messages</Text>
        </View>
        <View style={{ flex: 9 }}>
          <ChatMainItemList navigateToChat={navigateToChat} />
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar screenName={BottomNavigationScreens.MESSAGES} />
        </View>
      </View>
    </View>
  );
};

export default ChatMainScreen;
