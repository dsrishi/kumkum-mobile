import { Dimensions, Text, View } from "react-native";
import { Modal, Portal } from "react-native-paper";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  visible: boolean;
  title: string;
  descriptionText: string;
  buttonTitle: string;
  hideModal: () => void;
  onPressButton: () => void;
}

const NoFoundModal: FC<Props> = ({
  visible,
  title,
  descriptionText,
  buttonTitle,
  hideModal,
  onPressButton,
}) => {
  const { modalContainer, closeIcon, headingText, description } = styles();
  return (
    <View
      style={{
        height: 300,
        width: "100%",
        alignSelf: "center",
        justifyContent: "center",
        top: Dimensions.get("window").height / 2 - 300,
      }}
    >
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
        dismissable={false}
        theme={{
          colors: {
            backdrop: "transparent", // Disable the default backdrop
          },
        }}
      >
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
          <Text style={headingText}>{title}</Text>
          <Text style={description}>{descriptionText}</Text>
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
        </View>
      </Modal>
    </View>
  );
};

export default NoFoundModal;
