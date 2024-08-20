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
}

const DButton: FC<Props> = ({
  title,
  isPrimary,
  onPress,
  isDisabled,
  isLoading,
}) => {
  const { primaryButton, primaryButtonText } = styles();
  return (
    <TouchableOpacity
      style={isPrimary ? primaryButton : null}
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
        <Text style={isPrimary ? primaryButtonText : null}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default DButton;
