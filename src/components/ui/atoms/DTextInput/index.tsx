import React, { FC } from "react";
import { TextInput, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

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
}) => {
  const { inputWrapper, textInputView, inputIcon } = styles();
  return (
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
  );
};
export default DTextInput;
