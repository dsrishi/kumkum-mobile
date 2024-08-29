import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  visible: boolean;
  onPressButton: () => void;
}

const ComingSoonModal: FC<Props> = ({ visible, onPressButton }) => {
  const { modalContainer, closeIcon, headingText, description } = styles();
  return (
    <Portal>
      <Modal visible={visible} contentContainerStyle={modalContainer}>
        {/* <View>
          <IconF
            style={closeIcon}
            name={"x"}
            size={18}
            color={Colors.primary300}
            onPress={hideModal}
          />
        </View> */}
        <View style={{ paddingBottom: 10 }}>
          <Text style={headingText}>Exciting Things Are on the Way!</Text>
          <Text style={description}>
            We're crafting something special just for you. This feature is
            currently under development and will be available soon. Stay tuned
            for updates!
          </Text>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title="Got it"
            onPress={() => {
              onPressButton();
            }}
            isPrimary
          />
        </View>
      </Modal>
    </Portal>
  );
};

export default ComingSoonModal;
