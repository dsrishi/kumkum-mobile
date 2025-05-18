import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import React, { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import { useKeyboard } from "@react-native-community/hooks";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressButton: () => void;
  title: string;
  descriptionValue: string;
  descriptionValue2?: string;
  buttonTitle: string;
  buttonSize?: "small" | "large";
  skipTextEnabled?: boolean;
  skipTextValue?: string;
  onPressSkip?: () => void;
  isCloseIconVisible?: boolean;
  extra?: React.ReactNode;
  disableAutoCloseWhenButtonPressed?: boolean;
}

const WarningModal: FC<Props> = ({
  visible,
  hideModal,
  onPressButton,
  title,
  descriptionValue,
  descriptionValue2,
  buttonTitle,
  buttonSize,
  skipTextValue,
  skipTextEnabled,
  onPressSkip,
  isCloseIconVisible = true,
  extra,
  disableAutoCloseWhenButtonPressed = false,
}) => {
  const _buttonSize = buttonSize === "small" ? "small" : "large";
  const { modalContainer, closeIcon, headingText, description, skipText } =
    styles();
  const keyboard = useKeyboard();
  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
        style={{
          justifyContent: keyboard?.keyboardShown ? "flex-start" : "center",
        }}
      >
        {isCloseIconVisible ? (
          <View>
            <IconF
              style={closeIcon}
              name={"x"}
              size={18}
              color={Colors.primary300}
              onPress={hideModal}
            />
          </View>
        ) : null}

        <View style={{ paddingBottom: 10 }}>
          <Text style={headingText}>{title}</Text>
          <Text style={description}>{descriptionValue}</Text>
          {descriptionValue2 ? (
            <Text style={[description, { paddingVertical: 10 }]}>
              {descriptionValue2}
            </Text>
          ) : null}
        </View>

        {extra && <View style={{
          paddingHorizontal: 10
        }}>{extra}</View>}

        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={buttonTitle}
            onPress={() => {
              onPressButton();
              !disableAutoCloseWhenButtonPressed && hideModal();
            }}
            size={_buttonSize}
            isPrimary
          />
          {skipTextEnabled ? (
            <Text
              style={skipText}
              onPress={() => {
                onPressSkip && onPressSkip();
                hideModal();
              }}
            >
              {skipTextValue}
            </Text>
          ) : null}
        </View>
      </Modal>
    </Portal>
  );
};

export default WarningModal;
