import React, { ReactNode } from "react";
import { useKeyboard } from "@react-native-community/hooks";
export const KeyboardHiddenContent = ({
  children,
}: {
  children: ReactNode;
}) => {
  const keyboard = useKeyboard();
  return !keyboard?.keyboardShown ? children : null;
};
