import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import { Keyboard, Platform, Pressable, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import styles from "../heightStyle/styles";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditHeight: FC<Props> = ({ value, setValue }) => {
  const measurements = [
    { label: "cm", value: "cm" },
    { label: "Inches", value: "inches" },
    { label: "Feet & Inches", value: "feetInches" },
  ];
  // const [isValueFieldEmpty, setIsValueFieldEmpty] = useState<boolean>(false);
  const [option, setOption] = useState<string>("cm");
  const [height, setHeight] = useState<number>(value ? Number(value) : 0);
  const [heightInFeet, setHeightInFeet] = useState<number>(0);
  const [isFocus, setIsFocus] = useState<boolean>(false);

  // useEffect(() => {
  //   if (!value && value?.length < 0) {
  //     setIsValueFieldEmpty(true);
  //   } else {
  //     setIsValueFieldEmpty(false);
  //   }
  // }, [value]);

  useEffect(() => {
    if(value) {
      setHeight(Number(value));
    }
  }, []);

  useEffect(() => {
    if(option && (height || heightInFeet)) {
      if(option === "cm") {
        setValue(height.toString());
      } else if(option === "inches") {
        setValue((height * 2.54).toString());
      } else if(option === "feetInches") {
        setValue((height * 30.48 + heightInFeet * 2.54).toString());
      }
    }
  }, [option, height, heightInFeet]);

  const {
    dropdown,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
  } = styles();

  return (
    <View style={{ width: "100%", paddingBottom:5 }}>
      <Pressable
        onPress={Keyboard.dismiss}
        style={{ flexDirection: "row", alignSelf: "center" }}
      >
        <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
          <DTextInput
            placeholder={option === "feetInches" ? "Feet" : "00"}
            placeholderTextColor={Colors.primary600}
            value={height.toString()}
            onChangeText={(text) => {
              setHeight(Number(text));
            }}
          />
        </View>
        {option === "feetInches" ? (
          <View style={{ flex: 0.3, paddingRight: 5, paddingTop: 2 }}>
            <DTextInput
              placeholder={option === "feetInches" ? "Inches" : "00"}
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => {
                setHeightInFeet(Number(text));
              }}
            />
          </View>
        ) : null}
        <View style={{ flex: 0.4, paddingTop: Platform.OS === "ios" ? 0 : 11 }}>
          <Dropdown
            style={dropdown}
            placeholderStyle={placeholderStyle}
            selectedTextStyle={selectedTextStyle}
            inputSearchStyle={inputSearchStyle}
            containerStyle={dropDownContainer}
            itemTextStyle={dropDownText}
            iconStyle={iconStyle}
            activeColor={Colors.primary600}
            data={measurements}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={option || "cm"}
            value={option}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={(item) => {
              setOption(item.value);
              setIsFocus(false);
              setHeight(0);
              setHeightInFeet(0);
            }}
          />
        </View>
      </Pressable>
    </View>
  );
};

export default EditHeight;
