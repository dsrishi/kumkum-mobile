import { Modal, Portal, RadioButton } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC, useState } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import DTextInput from "../../atoms/DTextInput";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressButton: () => void;
  onPressSkip?: () => void;
  patnerName: string;
  unmatched: boolean;
}

const BlockUserModal: FC<Props> = ({
  visible,
  hideModal,
  onPressButton,
  onPressSkip,
  patnerName,
  unmatched,
}) => {
  const { modalContainer, closeIcon, headingText, description, skipText } =
    styles();

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
        style={{
          justifyContent: "center",
        }}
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
          <Text style={headingText}>
            Are You Sure You Want to {!unmatched ? "Block" : "Unblock"} this
            Person ?
          </Text>
          <Text style={description}>
            By {!unmatched ? "blocking" : "unblocking"} this person,
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              paddingHorizontal: 15,
              paddingBottom: 10,
            }}
          >
            <IconF name={"check"} size={18} color={"#00E778"} />
            <Text
              style={{
                fontFamily: FontFamily.interRegular,
                fontSize: FontSize.sizeXS,
                color: Colors.primary300,
                fontWeight: "200",
                lineHeight: 20,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >
              {`You and ${patnerName} will ${!unmatched ? "no longer" : ""} see each other's profile or message.`}
              
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              paddingHorizontal: 15,
              paddingBottom: 10,
            }}
          >
            <IconF name={"check"} size={18} color={"#00E778"} />
            <Text
              style={{
                fontFamily: FontFamily.interRegular,
                fontSize: FontSize.sizeXS,
                color: Colors.primary300,
                fontWeight: "200",
                lineHeight: 20,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >
              
              {!unmatched
                ? "This action cannot be undone."
                : "You will be contact with this person."}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              paddingHorizontal: 15,
              paddingBottom: 10,
            }}
          >
            <IconF name={"check"} size={18} color={"#00E778"} />
            <Text
              style={{
                fontFamily: FontFamily.interRegular,
                fontSize: FontSize.sizeXS,
                color: Colors.primary300,
                fontWeight: "200",
                lineHeight: 20,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >
              {!unmatched
                ? "They will not be notified that you have blocked them."
                : "They will be notified that you have unblocked them."}
            </Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={unmatched ? "Unblock this Person" : "Block this Person"}
            onPress={() => {
              onPressButton();
              hideModal();
            }}
            size={"small"}
            isPrimary
          />

          <Text
            style={skipText}
            onPress={() => {
              onPressSkip && onPressSkip();
              hideModal();
            }}
          >
            Cancel
          </Text>
        </View>
      </Modal>
    </Portal>
  );
};

export default BlockUserModal;
