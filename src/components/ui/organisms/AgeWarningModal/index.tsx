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
}

const AgeWarningModal: FC<Props> = ({ visible, hideModal, onPressButton }) => {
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
          <Text style={headingText}>Hey there!</Text>
          <Text style={description}>
            Looks like you're not quite ready to join us yet. Our app is for
            users 18 and over. How about join the fun when you're 18+?
          </Text>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title="Got it, I will leave"
            onPress={() => {
              onPressButton();
              hideModal();
            }}
            isPrimary
          />
          <Text style={skipText} onPress={hideModal}>
            Let me fix my age
          </Text>
        </View>
      </Modal>
    </Portal>
  );
};

export default AgeWarningModal;
