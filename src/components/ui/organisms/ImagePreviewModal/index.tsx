import { Modal, Portal } from "react-native-paper";
import { Image, Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  visible: boolean;
  url: string;
  hideModal: () => void;
}

const ImagePreviewModal: FC<Props> = ({ visible, url, hideModal }) => {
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

        <View
          style={{
            backgroundColor: Colors.primary200,
          }}
        >
          <Image
            resizeMode="contain"
            source={{
              uri: url,
            }}
            style={{ width: 300, height: 300 }}
          />
        </View>

        {/* <View>
          <Text style={headingText}>Going Global Soon!</Text>
        </View> */}
      </Modal>
    </Portal>
  );
};

export default ImagePreviewModal;
