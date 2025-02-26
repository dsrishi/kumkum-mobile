import React, { FC, useEffect, useRef, useState } from "react";
import { Keyboard, Text, View } from "react-native";
import DTextInput from "../../../atoms/DTextInput";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";
import PhoneInput from "react-native-phone-number-input";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditPhoneNo: FC<Props> = ({ value, setValue }) => {
  const phoneInput = useRef<PhoneInput>(null);
  const phonePattern = /^\+\d{1,2}(\d{7,14})$/;
  const getPhoneNumberWithoutCountryCode = (phoneNumber: string) => {
    const match = phoneNumber.match(phonePattern);
    if (match) {
      return match[1];
    }
  };
  const getNumberWithoutLeadingZero = (number: string) => {
    if (number.length === 9) {
      Keyboard.dismiss();
    }
    const formattedNumber = number.replace(/^0+/, "");
    setValue(formattedNumber);
  };

  return (
    <View>
      <PhoneInput
        ref={phoneInput}
        defaultValue={getPhoneNumberWithoutCountryCode(value)}
        value={value}
        defaultCode="LK"
        layout="second"
        onChangeText={(text) => {
          getNumberWithoutLeadingZero(text);
        }}
        withDarkTheme
        withShadow
        autoFocus
        placeholder="Phone Number"
        textInputProps={{
          placeholderTextColor: "#fff",
        }}
        textInputStyle={{
          borderBottomWidth: 1,
          borderColor: Colors.primary400,
          paddingVertical: 15,
          paddingLeft: 20,
          color: Colors.primary300,
          flex: 8,
          fontWeight: "400",
        }}
        codeTextStyle={{
          borderBottomWidth: 1,
          borderColor: Colors.primary400,
          paddingVertical: 15,
          paddingLeft: 20,
          paddingBottom: 20,
          color: Colors.primary300,
          flex: 8,
          fontWeight: "400",
        }}
        containerStyle={{
          backgroundColor: "transparent",
          alignSelf: "center",
          width: "100%",
        }}
        textContainerStyle={{
          backgroundColor: "transparent",
        }}
      />
      <Text
        style={{
          fontFamily: FontFamily.interRegular,
          fontSize: FontSize.sizeXS,
          color: Colors.primary300,
          textAlign: "center",
          fontWeight: "200",
          lineHeight: LineHeight.lineHeightSmall,
          paddingTop: 20,
          paddingRight: 20,
        }}
      >
        We'll send a 4-digit verification code to the number you provide here.
      </Text>
    </View>
  );
};

export default EditPhoneNo;
