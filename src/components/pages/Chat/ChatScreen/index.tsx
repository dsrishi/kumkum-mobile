import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Image, KeyboardAvoidingView, Platform, View } from "react-native";
import React, { FC } from "react";

import BottomChatFieldBar from "../../../ui/molecules/BottomChatFieldBar";
import ChatHeader from "../../../ui/molecules/ChatHeader";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ChatScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatMainScreen>["navigation"]
    >();

  const goBackToChat = () => {
    navigation.navigate(ScreenNames.ChatMainScreen);
  };

  const { container, gradientView, innerGradientView, topGradientView } =
    styles();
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
        <View style={{ top: 0 }}>
          <ChatHeader goBack={goBackToChat} />
        </View>
        <KeyboardAwareScrollView
          contentContainerStyle={{ flexGrow: 1 }}
        ></KeyboardAwareScrollView>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} // Adjust offset if needed
          style={{ flex: 1, justifyContent: "flex-end" }}
        >
          <View
            style={{
              bottom: 10,
              width: "100%",
              alignSelf: "center",
            }}
          >
            <BottomChatFieldBar />
          </View>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

export default ChatScreen;
