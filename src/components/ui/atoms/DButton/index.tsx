import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import React, { FC } from "react";

import { Colors } from "../../../../../globalStyles";
import styles from "./styles";

interface Props {
  title: string;
  isPrimary: boolean;
  onPress?: () => void;
  isDisabled?: boolean;
  isLoading?: boolean;
  size?: "small" | "large";
}

const DButton: FC<Props> = ({
  title,
  isPrimary,
  onPress,
  isDisabled,
  isLoading,
  size,
}) => {
  const {
    primaryButton,
    primaryButtonText,
    primaryButtonSmall,
    primaryButtonTextSmall,
  } = styles();
  const _size = size === "small" ? "small" : "large";
  return (
    <TouchableOpacity
      style={
        isPrimary
          ? _size === "small"
            ? primaryButtonSmall
            : primaryButton
          : null
      }
      onPress={onPress}
      disabled={isDisabled || isLoading}
    >
      {isLoading ? (
        <ActivityIndicator
          style={{ alignSelf: "center", justifyContent: "center" }}
          size="small"
          color={Colors.primary500}
        />
      ) : (
        <Text
          style={
            isPrimary
              ? _size === "small"
                ? primaryButtonTextSmall
                : primaryButtonText
              : null
          }
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default DButton;
