import React, { FC, useEffect, useState } from "react";
import { Text, View } from "react-native";
import DTextInput from "../../../atoms/DTextInput";
import { Colors, FontFamily, FontSize } from "../../../../../../globalStyles";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditEmail: FC<Props> = ({ value, setValue }) => {
  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);

  useEffect(() => {
    if (!value && value?.length < 0) {
      setIsValueFieldEmpty(true);
    } else {
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      if (!emailRegex.test(value)) {
        setIsValueFieldEmpty(true);
      } else{
        setIsValueFieldEmpty(false);
      }
    }
  }, [value]);

  return (
    <View>
      <DTextInput
        placeholder="Email Address"
        value={value}
        placeholderTextColor={Colors.primary600}
        onChangeText={(text) => setValue(text)}
        textContentType="emailAddress"
        isFieldEmpty={isValueFieldEmpty}
      />
      <Text
        style={{
          fontFamily: FontFamily.interRegular,
          fontSize: FontSize.sizeXS,
          color: Colors.primary300,
          fontWeight: "200",
          lineHeight: 20,
          paddingTop: 20,
        }}
      >
        We'll send a 4-digit code to this email.
      </Text>
    </View>
  );
};

export default EditEmail;
