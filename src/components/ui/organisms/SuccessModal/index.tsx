import { Image, Text, View } from "react-native";

import DButton from "../../atoms/DButton";
import { FC } from "react";
import Modal from "react-native-modal";
import styles from "./styles";

interface Props {
  title: string;
  subTitle: string;
  buttonText: string;
  isVisible: boolean;
  onClose: () => void;
  onPress: () => void;
}

const SuccessModal: FC<Props> = ({
  title,
  subTitle,
  buttonText,
  isVisible,
  onClose,
  onPress,
}) => {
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
              source={require("../../../../assets/success_new.png")}
            />
            <Text style={supportText}>{title}</Text>
            <Text style={supportText}>{subTitle}</Text>
          </View>
          <View style={buttonWrapper}>
            <DButton
              title={buttonText}
              isPrimary
              onPress={() => {
                onPress();
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SuccessModal;
