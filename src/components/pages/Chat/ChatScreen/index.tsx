import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from "react-native";
import React, { FC } from "react";

import BottomChatFieldBar from "../../../ui/molecules/BottomChatFieldBar";
import ChatHeader from "../../../ui/molecules/ChatHeader";
import ChatInitialDisappearingMessage from "../../../ui/molecules/ChatInitialDisappearingMessage";
import ChatText from "../../../ui/molecules/ChatText";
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

  const navigateToChatSettings = () => {
    navigation.navigate(ScreenNames.ChatSettingsScreen);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    dateTimeView,
    dateText,
    timeText,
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
        <View style={{ top: 0 }}>
          <ChatHeader
            goBack={goBackToChat}
            goToSettings={navigateToChatSettings}
          />
        </View>
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Disappearing Message for the First Time */}
          <ChatInitialDisappearingMessage isFirstTime={false} />
          <View>
            <View style={dateTimeView}>
              <Text style={dateText}>Today</Text>
              <Text style={timeText}>1:00 PM</Text>
            </View>
            <ChatText message="Hellooo! 👋" isUser={false} />
            <ChatText message="Hellooo how’s ur day going ?" isUser />
          </View>
        </KeyboardAwareScrollView>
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
