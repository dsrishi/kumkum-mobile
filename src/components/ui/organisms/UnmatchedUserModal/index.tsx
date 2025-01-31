import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";

import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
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
}

const UnmatchedUserModal: FC<Props> = ({
  visible,
  hideModal,
  onPressButton,
  onPressSkip,
  patnerName
}) => {
  const { modalContainer, closeIcon, headingText, description, skipText } =
    styles();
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
          <Text style={headingText}>
            Are You Sure You Want to Unmatch this Person ?
          </Text>
          <Text style={description}>By unmatching this person,</Text>

          <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 15, paddingBottom:10}}>
              <IconF
                name={"check"}
                size={18}
                color={'#00E778'}
              />
             <Text style={
              {
                 fontFamily: FontFamily.interRegular,
                      fontSize: FontSize.sizeXS,
                      color: Colors.primary300,
                      fontWeight: "200",
                      lineHeight: 20,
                      textAlign: "left",
                      paddingLeft: 10
                      
              }
             }>You won't be able to message or share things each other anymore.</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 15, paddingBottom:10}}>
              <IconF
                name={"check"}
                size={18}
                color={'#00E778'}
              />
             <Text style={
              {
                 fontFamily: FontFamily.interRegular,
                      fontSize: FontSize.sizeXS,
                      color: Colors.primary300,
                      fontWeight: "200",
                      lineHeight: 20,
                      textAlign: "left",
                      paddingLeft: 10
                      
              }
             }>Y{`You and ${patnerName} will no longer be connected.`}</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 15, paddingBottom:10}}>
              <IconF
                name={"check"}
                size={18}
                color={'#00E778'}
              />
             <Text style={
              {
                 fontFamily: FontFamily.interRegular,
                      fontSize: FontSize.sizeXS,
                      color: Colors.primary300,
                      fontWeight: "200",
                      lineHeight: 20,
                      textAlign: "left",
                      paddingLeft: 10
                      
              }
             }>They will be informed that you have unmatched them.</Text>
          </View>

      
        </View>
        <View style={{ paddingHorizontal: 50, paddingBottom: 50 }}>
          <DButton
            title={'Unmatch Person'}
            onPress={() => {
              onPressButton();
              hideModal();
            }}
            size={'small'}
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
