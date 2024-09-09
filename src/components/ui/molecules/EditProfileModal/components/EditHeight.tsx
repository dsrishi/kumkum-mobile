import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";


interface Props {
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
  }

const EditHeight: FC<Props> = ({
    value,
    setValue,
}) => {

  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);

  useEffect(() => {
    if(!value && value?.length < 0){
      setIsValueFieldEmpty(true);
    }else{
      setIsValueFieldEmpty(false);
    }
  },[value]);
 
  return (
    <>
      <DTextInput
        placeholder="Height(cm)"
        placeholderTextColor={Colors.primary600}
        value={value}
        onChangeText={setValue}
        isFieldEmpty={isValueFieldEmpty}
        textContentType="creditCardNumber"
      />
    </>
  );
};

export default EditHeight;
