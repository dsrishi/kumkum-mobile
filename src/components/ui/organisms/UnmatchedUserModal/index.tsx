import { Modal, Portal, RadioButton } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors, FontFamily, FontSize, LineHeight } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressButton: () => void;
  onPressSkip?: () => void;
  patnerName: string;
  unmatched: boolean;
}

const UnmatchedUserModal: FC<Props> = ({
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
            Are You Sure You Want to {!unmatched ? 'Unmatch' : 'Revive Unmatch'} this
            Person ?
          </Text>
          <Text style={description}>By {!unmatched ? 'unmatching' : 'reviving Unmatch'} this person,</Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              paddingHorizontal: 15,
              paddingBottom: 10,
            }}
          >
            <IconF name={"check"} size={18} color={"#00E778"} />
            <Text style={
              {
                 fontFamily: FontFamily.interRegular,
                      fontSize: FontSize.sizeXS,
                      color: Colors.primary300,
                      fontWeight: "200",
                      lineHeight: LineHeight.lineHeightSmall,
                      textAlign: "left",
                      paddingLeft: 10
                      
              }
             }>{
                !unmatched ? "You won't be able to message or share things each other anymore" : "You will be connected with this person."
             }</Text>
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
                lineHeight: LineHeight.lineHeightSmall,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >{`You and ${patnerName} will ${!unmatched ? 'no longer' : ''} be connected.`}</Text>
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
            <Text style={
              {
                 fontFamily: FontFamily.interRegular,
                      fontSize: FontSize.sizeXS,
                      color: Colors.primary300,
                      fontWeight: "200",
                      lineHeight: LineHeight.lineHeightSmall,
                      textAlign: "left",
                      paddingLeft: 10
                      
              }
             }>{!unmatched ? "They will be informed that you have unmatched them." : "They will be informed that you have revive unmatched them."}</Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={!unmatched ? "Unmatch User" : "Reviving Unmatch"}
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

export default UnmatchedUserModal;
