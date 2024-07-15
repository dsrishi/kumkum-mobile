import React, { FC } from "react";
import { Text, TextInput, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import { textContentType } from "../../../../dataTypes";

interface Props {
  placeholder?: string;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  onChangeText?: (text: string) => void;
  value?: string;
  keyboardType?: string;
  autoCapitalize?: string;
  autoCorrect?: boolean;
  onSubmitEditing?: () => void;
  enableIcon?: boolean;
  iconName?: string;
  onPressIcon?: () => void;
  isFieldEmpty?: boolean;
  textContentType?: textContentType;
}

const DTextInput: FC<Props> = ({
  placeholder,
  placeholderTextColor,
  secureTextEntry,
  onChangeText,
  value,
  autoCorrect,
  onSubmitEditing,
  enableIcon,
  iconName,
  onPressIcon,
  isFieldEmpty = false,
  textContentType,
}) => {
  const { inputWrapper, textInputView, inputIcon, warningText } = styles();
  return (
    <View>
      <View style={inputWrapper}>
        <TextInput
          style={textInputView}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={secureTextEntry}
          onChangeText={onChangeText}
          value={value}
          autoCorrect={autoCorrect}
          onSubmitEditing={onSubmitEditing}
          textContentType={textContentType}
        />
        {enableIcon ? (
          <IconF
            style={inputIcon}
            name={iconName || ""}
            size={18}
            color={Colors.primary600}
            onPress={onPressIcon}
          />
        ) : null}
      </View>
      {isFieldEmpty ? (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <IconA
            style={{
              color: Colors.secondary300,
              paddingRight: 5,
              paddingTop: 5,
            }}
            name={"warning"}
            size={18}
            color={Colors.primary600}
            onPress={onPressIcon}
          />
          <Text style={warningText}>Fill out this field to continue!</Text>
        </View>
      ) : null}
    </View>
  );
};
export default DTextInput;
