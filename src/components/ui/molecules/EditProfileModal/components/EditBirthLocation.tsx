import React, { FC, useEffect, useState, useCallback } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import { GooglePlaceDetail } from "../../../../../dataTypes";
import { View, TouchableWithoutFeedback, Keyboard } from "react-native";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditBirthLocation: FC<Props> = ({ value, setValue }) => {
  const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);
  const [selectedPlace, setSelectedPlace] = useState<GooglePlaceDetail | null>(null);
  const [isFocus, setIsFocus] = useState<boolean>(false);

  // Update value field empty status whenever value changes
  useEffect(() => {
    setIsValueFieldEmpty(!value || value.length === 0);
  }, [value]);

  // Handle place selection 
  const handlePlaceSelection = useCallback((place: GooglePlaceDetail) => {
    if (place?.name) {
      // Update selected place
      setSelectedPlace(place);
      // Update the value with the selected place name
      setValue(place.name);
      // Immediately unfocus and dismiss keyboard
      setIsFocus(false);
      Keyboard.dismiss();
    }
  }, [setValue]);

  // Handle outside press to dismiss the keyboard and autocomplete
  const handleOutsidePress = useCallback(() => {
    if (isFocus) {
      setIsFocus(false);
      Keyboard.dismiss();
    }
  }, [isFocus]);

  return (
    <TouchableWithoutFeedback onPress={handleOutsidePress}>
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
            setSelectedPlace={handlePlaceSelection}
            customHeight={60}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default EditBirthLocation;
