import React, { FC, useEffect, useState } from "react";
import { Text, View } from "react-native";
import DTextInput from "../../../atoms/DTextInput";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditEmail: FC<Props> = ({ value, setValue }) => {
  const [isInitiallyNoEmail, setIsInitiallyNoEmail] = useState<boolean>(true);
  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    if (localValue === null) {
      setIsInitiallyNoEmail(true);
      setIsValueFieldEmpty(false);
    } else if (typeof localValue === "string" && localValue.length === 0) {
      setIsValueFieldEmpty(true);
      setIsInitiallyNoEmail(false);
    } else {
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      if (!emailRegex.test(localValue)) {
        setIsValueFieldEmpty(true);
      } else {
        setIsValueFieldEmpty(false);
      }
      setIsInitiallyNoEmail(false);
    }
  }, [localValue]);

  const handleChangeText = (text: string) => {
    setLocalValue(text);
    setValue(text);
  };

  return (
    <View>
      <DTextInput
        placeholder="Email Address"
        value={localValue}
        placeholderTextColor={Colors.primary600}
        onChangeText={handleChangeText}
        textContentType="emailAddress"
        isFieldEmpty={isValueFieldEmpty}
        emptyFieldText={
          isInitiallyNoEmail ? "Please enter your email address" : ""
        }
      />
      <Text
        style={{
          fontFamily: FontFamily.interRegular,
          fontSize: FontSize.sizeXS,
          color: Colors.primary300,
          fontWeight: "200",
          lineHeight: LineHeight.lineHeightSmall,
          paddingTop: 20,
        }}
      >
        We'll send a 4-digit code to this email.
      </Text>
    </View>
  );
};

export default React.memo(EditEmail);
