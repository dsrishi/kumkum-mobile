import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors, FontFamily, FontSize } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import IconI from "react-native-vector-icons/Ionicons";

interface Props {
  displayName: string;
  setDisplayName: React.Dispatch<React.SetStateAction<string>>;
  isAlreadyTaken: boolean;
}

const EditDisplayName: FC<Props> = ({
  displayName,
  setDisplayName,
  isAlreadyTaken,
}) => {
  const [isDisplayNameFieldEmpty, setIsDisplayNameFieldEmpty] =
    useState<boolean>(false);

  useEffect(() => {
    if (!displayName && displayName?.length < 0) {
      setIsDisplayNameFieldEmpty(true);
    } else {
      setIsDisplayNameFieldEmpty(false);
    }
  }, [displayName]);

  return (
    <View>
      <DTextInput
        placeholder="Display Name"
        placeholderTextColor={Colors.primary600}
        value={displayName}
        onChangeText={setDisplayName}
        isFieldEmpty={isDisplayNameFieldEmpty}
        textContentType="familyName"
      />
      
        <View style={{ flexDirection: "row", paddingTop: 5, display: isAlreadyTaken ? 'flex' : 'none' }}>
        <IconI
          style={{ alignSelf: "center", justifyContent: "center" }}
          name={"warning-outline"}
          size={18}
          color={Colors.secondary300}
        />
        <Text
          style={{
            fontFamily: FontFamily.interRegular,
            fontSize: FontSize.sizeXS,
            color:Colors.secondary300,
            fontWeight: "300",
            lineHeight: 20,
            alignSelf: "center",
            justifyContent: "center",
            paddingLeft: 10,
            paddingRight: 20,
          }}
        >
          Sorry, that name's taken. Please try another or choose
        </Text>
      </View>
    </View>
  );
};

export default EditDisplayName;
