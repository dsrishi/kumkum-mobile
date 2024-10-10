import { FC, useState } from "react";
import { Keyboard, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DTextInput from "../../atoms/DTextInput";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";

interface Props {
  onSendMessage: (message: string) => void;
  setLastMessage: (message: string) => void;
}

const BottomChatFieldBar: FC<Props> = ({ onSendMessage, setLastMessage }) => {
  const [message, setMessage] = useState<string>("");
  const {
    redLine,
    bottomBarContainer,
    textInputContainer,
    textInputWrapper,
    iconWrapper,
    iconInnerWrapper,
    iconView,
  } = styles(message);
  return (
    <View>
      <View style={redLine} />
      <View style={bottomBarContainer}>
        <View style={textInputContainer}>
          <View style={textInputWrapper}>
            <DTextInput
              value={message}
              onChangeText={(text) => setMessage(text)}
              placeholder="Type your message here..."
              placeholderTextColor={Colors.primary600}
            />
          </View>
        </View>
        {message ? (
          <View style={iconWrapper}>
            <TouchableOpacity
              style={iconInnerWrapper}
              onPress={() => {
                onSendMessage(message);
                setLastMessage(message);
                setMessage("");
                Keyboard.dismiss();
              }}
              disabled={!message}
            >
              <IconI
                style={iconView}
                name={"send-sharp"}
                size={20}
                color={Colors.primary300}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default BottomChatFieldBar;
