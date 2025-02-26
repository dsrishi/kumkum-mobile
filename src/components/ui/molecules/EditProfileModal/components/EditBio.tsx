import React, { FC, useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import DTextInput from "../../../atoms/DTextInput";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";

interface Props {
  value: string;
  setValue: (text: string) => void;
  generatedBio?: string;
}

const EditBio: FC<Props> = ({ value, setValue, generatedBio }) => {
  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    if (generatedBio) {
      setLocalValue(generatedBio);
      setValue(generatedBio);
    }
  }, [generatedBio]);

  useEffect(() => {
    if (!value && value?.length < 0) {
      setIsValueFieldEmpty(true);
    } else {
      setIsValueFieldEmpty(false);
    }
  }, [value]);

  const handleChangeText = (text: string) => {
    setLocalValue(text);
    setValue(text);
  };

  return (
    <View
      style={{
        justifyContent: "center",
        paddingBottom: 20,
        marginTop: 10,
      }}
    >
      <TextInput
        style={{
          borderColor: Colors.primary400,
          alignSelf: "center",
          borderWidth: 1,
          borderRadius: 10,
          borderStyle: "dashed",
          width: "95%",
          minHeight: 220,
          backgroundColor: Colors.primary200,
          color: Colors.primary300,
          paddingHorizontal: 10,
          marginBottom: 10,
        }}
        onChangeText={handleChangeText}
        textAlign="left"
        multiline
        scrollEnabled
        value={localValue}
      />
      <Text
        style={{
          fontFamily: FontFamily.interRegular,
          fontSize: FontSize.sizeSmall,
          color: Colors.primary600,
          fontWeight: "200",
          lineHeight: LineHeight.lineHeightSmall,
          flexDirection: "row",
          alignSelf: "flex-end",
          paddingRight: 20,
          paddingBottom: 40,
          bottom: 0,
          position: "absolute",
        }}
      >
        (Max: 250 Characters)
      </Text>
    </View>
  );
};

export default React.memo(EditBio);
