import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  onPressPreview: () => void;
  onPressEditProfile: () => void;
}

const ProfileOptions: FC<Props> = ({ onPressPreview, onPressEditProfile }) => {
  const {
    optionsWrapper,
    optionItemWrapper,
    middleOptionItemWrapper,
    optionText,
  } = styles();
  return (
    <View style={optionsWrapper}>
      <TouchableOpacity style={optionItemWrapper} onPress={onPressPreview}>
        <IconF name="eye" size={20} color={Colors.primary600} />
        <Text style={optionText}>Preview</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={middleOptionItemWrapper}
        onPress={onPressEditProfile}
      >
        <IconF name="edit-2" size={20} color={Colors.primary600} />
        <Text style={optionText}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity style={optionItemWrapper}>
        <IconF name="settings" size={20} color={Colors.primary600} />
        <Text style={optionText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileOptions;
