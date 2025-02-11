import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import { GooglePlaceDetail } from "../../../../../dataTypes";
import { Pressable, View } from "react-native";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditBirthLocation: FC<Props> = ({ value, setValue }) => {
  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);

  const [selectedPlace, setSelectedPlace] = useState<GooglePlaceDetail | null>(
    null
  );

  const [isFocus, setIsFocus] = useState<boolean>(false);

  useEffect(() => {
    if (selectedPlace?.name) {
      setValue(selectedPlace.name);
    }
  }, [JSON.parse(JSON.stringify(selectedPlace))]);

  useEffect(() => {
    if (!value && value?.length < 0) {
      setIsValueFieldEmpty(true);
      setIsFocus(false);
    } else {
      setIsValueFieldEmpty(false);
    }
  }, [value]);

  return (
    <View
      style={{
        marginBottom: 20,
        paddingTop: 10,
      }}
    >
      {!isFocus ? (
          <DTextInput
          placeholder="Birth Location"
          placeholderTextColor={Colors.primary600}
          isFieldEmpty={isValueFieldEmpty}
          value={value}
          onPress={() => setIsFocus(true)}
        />
      ) : (
        <DTextInput
          placeholder="Birth Location"
          placeholderTextColor={Colors.primary600}
          isFieldEmpty={isValueFieldEmpty}
          googleAutocomplete={true}
          setSelectedPlace={setSelectedPlace}
          customHeight={60}
        />
      )}
    </View>
  );
};

export default EditBirthLocation;
