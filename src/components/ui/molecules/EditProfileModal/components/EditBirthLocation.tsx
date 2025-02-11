import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import { GooglePlaceDetail } from "../../../../../dataTypes";
import { View } from "react-native";


interface Props {
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
  }

const EditBirthLocation: FC<Props> = ({
  value,
  setValue,
}) => {

  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);

  const [selectedPlace, setSelectedPlace] = useState<GooglePlaceDetail | null>(
      null
    );

    useEffect(() => {
      if(selectedPlace?.name){
        setValue(selectedPlace.name);
      }
    },[JSON.parse(JSON.stringify(selectedPlace))]);

    
  useEffect(() => {
    if(!value && value?.length < 0){
      setIsValueFieldEmpty(true);
    }else{
      setIsValueFieldEmpty(false);
    }
  },[value]);
 
  return (
    <View style={{
      marginBottom: 20,
      paddingTop: 10,
    }}>
      <DTextInput
        placeholder="Birth Location"
        placeholderTextColor={Colors.primary600}
        isFieldEmpty={isValueFieldEmpty}
        googleAutocomplete={true}
        setSelectedPlace={setSelectedPlace}
      />
    </View>
  );
};

export default EditBirthLocation;
