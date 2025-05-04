import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import { View } from "react-native";


interface Props {
    firstName: string;
    lastName?: string;
    setFirstName: React.Dispatch<React.SetStateAction<string>>;
    setLastName: React.Dispatch<React.SetStateAction<string | undefined>>;
  }

const EditName: FC<Props> = ({
    firstName,
    lastName,
    setFirstName,
    setLastName,
}) => {

  const [isFirstNameFieldEmpty, setIsFirstNameFieldEmpty] = useState<boolean>(false);

  useEffect(() => {
    if(!firstName && firstName?.length < 0){
      setIsFirstNameFieldEmpty(true);
    }else{
        setIsFirstNameFieldEmpty(false);
    }
  },[firstName]);
 
  return (
    <View style={{ marginBottom: 10 }}>
      <DTextInput
        placeholder="First Name"
        placeholderTextColor={Colors.primary600}
        value={firstName}
        onChangeText={setFirstName}
        isFieldEmpty={isFirstNameFieldEmpty}
        textContentType="familyName"
      />

      <DTextInput
        placeholder="Last Name"
        placeholderTextColor={Colors.primary600}
        value={lastName}
        onChangeText={setLastName}
        textContentType="familyName"
      />
    </View>
  );
};

export default EditName;
