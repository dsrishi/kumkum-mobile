import React, { FC } from "react";
import { Text, TouchableOpacity } from "react-native";

import styles from "./styles";

interface Props {
  title: string;
  isPrimary: boolean;
  onPress?: () => void;
}

const DButton: FC<Props> = ({ title, isPrimary, onPress }) => {
  const { primaryButton, primaryButtonText } = styles();
  return (
    <TouchableOpacity
      style={isPrimary ? primaryButton : null}
      onPress={onPress}
    >
      <Text style={isPrimary ? primaryButtonText : null}>{title}</Text>
    </TouchableOpacity>
  );
};

export default DButton;
