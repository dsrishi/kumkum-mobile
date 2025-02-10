import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";

import CircularProgressBar from "../../molecules/CircularProgressBar";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC, useState } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  profileImage: string;
  profilePercentage: number;
  visible: boolean;
  hideModal: () => void;
  onPressButton: () => void;
}

const ProfileSuccessModal: FC<Props> = ({
  profileImage,
  profilePercentage,
  visible,
  hideModal,
  onPressButton,
}) => {
  const {
    modalContainer,
    closeIcon,
    headingText,
    description,
    mainHeadingText,
  } = styles();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={() => {
          hideModal();
        }}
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
        <View style={{ alignSelf: "center" }}>
          <CircularProgressBar
            progress={profilePercentage}
            size={100}
            imageSource={{
              uri: profileImage,
            }}
          />
        </View>
        <View style={{ paddingBottom: 10 }}>
          <Text style={mainHeadingText}>Fantastic!</Text>
          <Text style={headingText}>You put together an amazing profile!</Text>
          <Text style={description}>
            But remember, a more complete profile can help you see who's
            interested in you too.
          </Text>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title="Got it"
            onPress={() => {
              hideModal();
              onPressButton();
            }}
            isPrimary
          />
        </View>
      </Modal>
    </Portal>
  );
};

export default ProfileSuccessModal;
