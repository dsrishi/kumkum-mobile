import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DTextInput from "../../atoms/DTextInput";
import { FC } from "react";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";

const BottomChatFieldBar: FC = () => {
  const {
    redLine,
    bottomBarContainer,
    textInputContainer,
    textInputWrapper,
    iconWrapper,
    iconInnerWrapper,
    iconView,
  } = styles();
  return (
    <View>
      <View style={redLine} />
      <View style={bottomBarContainer}>
        <View style={textInputContainer}>
          <View style={textInputWrapper}>
            <DTextInput
              placeholder="Type your message here..."
              placeholderTextColor={Colors.primary600}
            />
          </View>
        </View>
        <View style={iconWrapper}>
          <TouchableOpacity style={iconInnerWrapper}>
            <IconI
              style={iconView}
              name={"send-sharp"}
              size={20}
              color={Colors.primary300}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BottomChatFieldBar;
