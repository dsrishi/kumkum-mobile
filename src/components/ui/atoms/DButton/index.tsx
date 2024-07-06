import React, { FC } from "react";
import { Text, TouchableOpacity } from "react-native";

import styles from "./styles";

interface Props {
  title: string;
  isPrimary: boolean;
  onPress?: () => void;
  isDisabled?: boolean;
}

const DButton: FC<Props> = ({ title, isPrimary, onPress, isDisabled }) => {
  const { primaryButton, primaryButtonText } = styles();
  return (
    <TouchableOpacity
      style={isPrimary ? primaryButton : null}
      onPress={onPress}
      disabled={isDisabled}
    >
      <Text style={isPrimary ? primaryButtonText : null}>{title}</Text>
    </TouchableOpacity>
  );
};

export default DButton;
