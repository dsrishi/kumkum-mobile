import React, { FC } from "react";
import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconE from "react-native-vector-icons/Entypo";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  passwordValidation: {
    lowercase: boolean;
    uppercase: boolean;
    number: boolean;
    length: boolean;
  };
}

const PasswordValidationSection: FC<Props> = (passwordValidation) => {
  const { container, rowView, innerRightRowView, innerRowView, textView } =
    styles();
  return (
    <View style={container}>
      <View style={rowView}>
        <View style={innerRowView}>
          {passwordValidation.passwordValidation.lowercase ? (
            <IconF name={"check"} size={18} color={Colors.secondary000} />
          ) : (
            <IconE name={"dot-single"} size={25} color={Colors.primary600} />
          )}

          <Text style={textView}>1 Lowercase Letter</Text>
        </View>
        <View style={innerRightRowView}>
          {passwordValidation.passwordValidation.length ? (
            <IconF name={"check"} size={18} color={Colors.secondary000} />
          ) : (
            <IconE name={"dot-single"} size={25} color={Colors.primary600} />
          )}
          <Text style={textView}>Min. 8 Characters</Text>
        </View>
      </View>
      <View style={rowView}>
        <View style={innerRowView}>
          {passwordValidation.passwordValidation.uppercase ? (
            <IconF name={"check"} size={18} color={Colors.secondary000} />
          ) : (
            <IconE name={"dot-single"} size={25} color={Colors.primary600} />
          )}
          <Text style={textView}>1 Uppercase Letter</Text>
        </View>
        <View style={innerRightRowView}>
          {passwordValidation.passwordValidation.number ? (
            <IconF name={"check"} size={18} color={Colors.secondary000} />
          ) : (
            <IconE name={"dot-single"} size={25} color={Colors.primary600} />
          )}
          <Text style={textView}>1 Number</Text>
        </View>
      </View>
    </View>
  );
};

export default PasswordValidationSection;
