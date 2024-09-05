import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";


interface Props {
    displayName: string;
    setDisplayName: React.Dispatch<React.SetStateAction<string>>;
  }

const EditDisplayName: FC<Props> = ({
  displayName,
  setDisplayName,
}) => {

  const [isDisplayNameFieldEmpty, setIsDisplayNameFieldEmpty] = useState<boolean>(false);

  useEffect(() => {
    if(!displayName && displayName?.length < 0){
      setIsDisplayNameFieldEmpty(true);
    }else{
      setIsDisplayNameFieldEmpty(false);
    }
  },[displayName]);
 
  return (
    <>
      <DTextInput
        placeholder="Display Name"
        placeholderTextColor={Colors.primary600}
        value={displayName}
        onChangeText={setDisplayName}
        isFieldEmpty={isDisplayNameFieldEmpty}
        textContentType="familyName"
      />
    </>
  );
};

export default EditDisplayName;
