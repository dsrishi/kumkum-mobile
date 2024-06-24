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

const InfoModal: FC<Props> = ({ visible, hideModal, onPressButton }) => {
  const { modalContainer, closeIcon, headingText, description } = styles();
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
          <Text style={headingText}>Going Global Soon!</Text>
          <Text style={description}>
            We're currently based in Sri Lanka, but expanding soon. Stay tuned
            to connect with amazing people worldwide!
          </Text>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title="Got it"
            onPress={() => {
              onPressButton();
              hideModal();
            }}
            isPrimary
          />
        </View>
      </Modal>
    </Portal>
  );
};

export default InfoModal;
