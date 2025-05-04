import React, { FC, useRef, useState } from "react";
import { TextInput, View, StyleSheet, TextInputProps, Platform, NativeSyntheticEvent, TextInputContentSizeChangeEventData } from "react-native";
import { Colors, FontFamily } from "../../../../../globalStyles";

interface MessageInputFieldProps extends TextInputProps {
  placeholder?: string;
  placeholderTextColor?: string;
  value: string;
  onChangeText: (text: string) => void;
  customHeight?: number;
  maxHeight?: number;
}

const MessageInputField: FC<MessageInputFieldProps> = ({
  placeholder,
  placeholderTextColor,
  value,
  onChangeText,
  maxHeight = 150, // Approximately 6 lines
  ...props
}) => {
  const [inputHeight, setInputHeight] = useState<number>(40);
  
  const handleContentSizeChange = (e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>) => {
    const contentHeight = e.nativeEvent.contentSize.height;
    // Limit the height to maxHeight
    const newHeight = Math.min(Math.max(40, contentHeight), maxHeight);
    setInputHeight(newHeight);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          { height: inputHeight }
        ]}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor || Colors.primary600}
        multiline={true}
        value={value}
        onChangeText={onChangeText}
        onContentSizeChange={handleContentSizeChange}
        scrollEnabled={true}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    color: Colors.primary300,
    fontFamily: FontFamily.interRegular,
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 0,
    textAlignVertical: 'top',
    minHeight: 40,
    ...Platform.select({
      ios: {
        paddingTop: 8,
        paddingBottom: 8,
      },
      android: {
        paddingTop: 6,
        paddingBottom: 6,
      }
    }),
  }
});

export default MessageInputField;