import { Image, Text, View } from "react-native";

import DButton from "../../atoms/DButton";
import { FC } from "react";
import Modal from "react-native-modal";
import styles from "./styles";

interface Props {
  isVisible: boolean;
  onClose: () => void;
}

const SuccessModal: FC<Props> = ({ isVisible, onClose }) => {
  const {
    modalContainer,
    modalInnerContainer,
    imageView,
    imageLayout,
    supportText,
    buttonWrapper,
  } = styles();
  return (
    <View>
      <Modal
        isVisible={isVisible}
        onBackdropPress={onClose}
        backdropOpacity={0.7}
        swipeDirection="down"
        style={modalContainer}
      >
        <View style={modalInnerContainer}>
          <View style={imageView}>
            <Image
              style={imageLayout}
              source={require("../../../../assets/success.png")}
            />
            <Text style={supportText}>Email Address</Text>
            <Text style={supportText}>Verified successfully!</Text>
          </View>
          <View style={buttonWrapper}>
            <DButton title="Continue" isPrimary onPress={() => {}} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SuccessModal;
