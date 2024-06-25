import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressButton: () => void;
  title: string;
  descriptionValue: string;
  buttonTitle: string;
  skipTextEnabled?: boolean;
  skipTextValue?: string;
  onPressSkip?: () => void;
}

const WarningModal: FC<Props> = ({
  visible,
  hideModal,
  onPressButton,
  title,
  descriptionValue,
  buttonTitle,
  skipTextValue,
  skipTextEnabled,
  onPressSkip,
}) => {
  const { modalContainer, closeIcon, headingText, description, skipText } =
    styles();
  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
      >
        <View>
          <IconF
            style={closeIcon}
            name={"x"}
            size={18}
            color={Colors.primary300}
            onPress={hideModal}
          />
        </View>
        <View style={{ paddingBottom: 10 }}>
          <Text style={headingText}>{title}</Text>
          <Text style={description}>{descriptionValue}</Text>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={buttonTitle}
            onPress={() => {
              onPressButton();
              hideModal();
            }}
            isPrimary
          />
          {skipTextEnabled ? (
            <Text style={skipText} onPress={onPressSkip}>
              {skipTextValue}
            </Text>
          ) : null}
        </View>
      </Modal>
    </Portal>
  );
};

export default WarningModal;
