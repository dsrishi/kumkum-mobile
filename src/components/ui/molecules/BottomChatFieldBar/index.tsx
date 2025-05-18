import { FC, useState } from "react";
import { Alert, Keyboard, Text, TouchableOpacity, View } from "react-native";
// import { Ionicons } from '@expo/vector-icons';

import { Colors } from "../../../../../globalStyles";
import DTextInput from "../../atoms/DTextInput";
import MessageInputField from "../MessageInputField";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";
import Svg, { Path } from "react-native-svg";
import WarningModal from "../../organisms/WarningModal";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../helpers/ProfilePicHelper/ProfilePicHelper";

interface BottomChatFieldBarProps {
  onSendMessage: (message: string, type: "TEXT" | "IMAGE") => void;
  setLastMessage: (message: string) => void;
  onSendImage: (imageUri: string) => void;
}

const BottomChatFieldBar: FC<BottomChatFieldBarProps> = ({
  onSendMessage,
  setLastMessage,
  onSendImage,
}) => {
  const [message, setMessage] = useState<string>("");
  const {
    redLine,
    bottomBarContainer,
    textInputContainer,
    textInputWrapper,
    iconWrapper,
    iconInnerWrapper,
    iconView,
  } = styles(message);

  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);
  // const [images, setImages] = useState<string[]>([
  //   `data:${imageType};base64,${imageData}` || "",
  // ]);

  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
  };

  const handleGetImageFromGallery = async () => {
    const imageAsset = await getProfileImageFromGallery();

    if (imageAsset?.path) {
      onSendImage(`data:image/png;base64,${imageAsset.data}`);
    }

    hidePermissionModal();
  };

  const handleGetImageFromCamera = async () => {
    const imageAsset = await getProfileImageFromCamera();
    if (imageAsset?.path) {
      onSendImage(`data:image/png;base64,${imageAsset.data}`);
    }

    hidePermissionModal();
  };

  return (
    <View>
      <WarningModal
        visible={permissionModalVisible}
        hideModal={hidePermissionModal}
        onPressButton={handleGetImageFromCamera}
        skipTextValue="Choose from Gallery"
        onPressSkip={handleGetImageFromGallery}
        title={"Upload Image"}
        descriptionValue={"From where would you like to upload image?"}
        buttonTitle={"Take a Photo"}
        skipTextEnabled={true}
      />
      <View style={redLine} />
      <View style={bottomBarContainer}>
        <View style={textInputContainer}>
          <View style={[textInputWrapper,{
            height: message?.length > 30 ? 100 : 'auto',
          }]}>
            <TouchableOpacity
              onPress={() => {
                setPermissionModalVisible(true);
                Keyboard.dismiss();
              }}
              style={{ marginHorizontal: 12, alignSelf: 'center' }}
            >
              <Svg width="24" height="24" viewBox="0 0 18 18" fill="none">
                <Path
                  d="M14.625 2.25H3.375C3.07663 2.25 2.79048 2.36853 2.5795 2.5795C2.36853 2.79048 2.25 3.07663 2.25 3.375V14.625C2.25 14.9234 2.36853 15.2095 2.5795 15.4205C2.79048 15.6315 3.07663 15.75 3.375 15.75H14.625C14.9234 15.75 15.2095 15.6315 15.4205 15.4205C15.6315 15.2095 15.75 14.9234 15.75 14.625V3.375C15.75 3.07663 15.6315 2.79048 15.4205 2.5795C15.2095 2.36853 14.9234 2.25 14.625 2.25ZM3.375 3.375H14.625V8.81578L12.889 7.07906C12.678 6.86824 12.392 6.74982 12.0938 6.74982C11.7955 6.74982 11.5095 6.86824 11.2985 7.07906L3.75258 14.625H3.375V3.375ZM14.625 14.625H5.34375L12.0938 7.875L14.625 10.4062V14.625ZM6.75 8.4375C7.08376 8.4375 7.41002 8.33853 7.68752 8.1531C7.96503 7.96768 8.18132 7.70413 8.30905 7.39578C8.43677 7.08743 8.47019 6.74813 8.40508 6.42078C8.33996 6.09344 8.17924 5.79276 7.94324 5.55676C7.70724 5.32076 7.40656 5.16004 7.07922 5.09492C6.75187 5.02981 6.41257 5.06323 6.10422 5.19095C5.79587 5.31868 5.53232 5.53497 5.3469 5.81248C5.16147 6.08998 5.0625 6.41624 5.0625 6.75C5.0625 7.19755 5.24029 7.62678 5.55676 7.94324C5.87322 8.25971 6.30245 8.4375 6.75 8.4375ZM6.75 6.1875C6.86125 6.1875 6.97001 6.22049 7.06251 6.2823C7.15501 6.34411 7.22711 6.43196 7.26968 6.53474C7.31226 6.63752 7.3234 6.75062 7.30169 6.85974C7.27999 6.96885 7.22641 7.06908 7.14775 7.14775C7.06908 7.22641 6.96885 7.27999 6.85974 7.30169C6.75062 7.3234 6.63752 7.31226 6.53474 7.26968C6.43196 7.22711 6.34411 7.15501 6.2823 7.06251C6.22049 6.97001 6.1875 6.86125 6.1875 6.75C6.1875 6.60082 6.24676 6.45774 6.35225 6.35225C6.45774 6.24676 6.60082 6.1875 6.75 6.1875Z"
                  fill="white"
                />
              </Svg>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <MessageInputField
                value={message}
                onChangeText={(text) => setMessage(text)}
                placeholder="Type your message here..."
                placeholderTextColor={Colors.primary600}
              />
            </View>
          </View>
        </View>
        {message ? (
          <View style={iconWrapper}>
            <TouchableOpacity
              style={iconInnerWrapper}
              onPress={() => {
                onSendMessage(message, "TEXT");
                setLastMessage(message);
                setMessage("");
                Keyboard.dismiss();
              }}
              disabled={!message}
            >
              <IconI
                style={iconView}
                name={"send-sharp"}
                size={20}
                color={Colors.primary300}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default BottomChatFieldBar;
