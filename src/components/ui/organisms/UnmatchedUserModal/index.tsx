import { Modal, Portal, RadioButton } from "react-native-paper";
import { Text, View } from "react-native";

import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import { FC, useState } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import DTextInput from "../../atoms/DTextInput";
import { useKeyboard } from "@react-native-community/hooks";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressButton: (reason: string) => void;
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
  const keyboard = useKeyboard();
  const [reason, setReason] = useState("");
  const [checked, setChecked] = useState("");
  const { modalContainer, closeIcon, headingText, description, skipText } =
    styles();

  const reasonInputText = (
    <View
      style={{
        paddingTop: 0,
        paddingBottom: 25,
        paddingHorizontal: 40,
        flexDirection: "column",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="child_safety_concerns"
          status={checked === "child_safety_concerns" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("child_safety_concerns");
            setReason("Child safety concerns");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeXS,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Child safety concerns
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="harassment_or_inappropriate_behavior"
          status={
            checked === "harassment_or_inappropriate_behavior"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("harassment_or_inappropriate_behavior");
            setReason("Harassment or Inappropriate behavior");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeXS,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Harassment or Inappropriate behavior
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="fake_profiles_or_misrepresentation"
          status={
            checked === "fake_profiles_or_misrepresentation"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("fake_profiles_or_misrepresentation");
            setReason("Fake profiles or misrepresentation");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeXS,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Fake profiles or misrepresentation
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="others"
          status={checked === "others" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("others");
            setReason("");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />

        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeXS,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Others
        </Text>
      </View>

      {checked === "others" && (
        <DTextInput
          placeholder="Reason"
          value={reason}
          onChangeText={(text) => setReason(text)}
          placeholderTextColor={Colors.primary600}
        />
      )}
    </View>
  );

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
        style={{
          justifyContent: keyboard?.keyboardShown ? "flex-start" : "center",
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
            Are You Sure You Want to {!unmatched ? "Unmatch" : "Revive Unmatch"}{" "}
            this Person ?
          </Text>
          <Text style={description}>
            By {!unmatched ? "unmatching" : "reviving Unmatch"} this person,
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
                lineHeight: LineHeight.lineHeightSmall,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >
              {!unmatched
                ? "You won't be able to message or share things each other anymore"
                : "You will be connected with this person."}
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
                lineHeight: LineHeight.lineHeightSmall,
                textAlign: "left",
                paddingLeft: 10,
              }}
            >{`You and ${patnerName} will ${!unmatched ? "no longer" : ""} be connected.`}</Text>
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
            >
              {!unmatched
                ? "They will be informed that you have block them."
                : "They will be informed that you have unblock them."}
            </Text>
          </View>

          {!unmatched && reasonInputText}
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={unmatched ? "Unblock User" : "Block User"}
            onPress={() => {
              onPressButton(reason);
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
