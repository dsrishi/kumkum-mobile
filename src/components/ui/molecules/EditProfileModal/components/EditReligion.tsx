import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { View } from "react-native";
import styles from "../styles";
import { Dropdown } from "react-native-element-dropdown";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditReligion: FC<Props> = ({ value, setValue }) => {
  const {
    dropdown,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
  } = styles();

  const religions = [
    { label: "Hinduism", value: "Hinduism" },
    { label: "Buddhism", value: "Buddhism" },
    { label: "Islam", value: "Islam" },
    { label: "Christianity", value: "Christianity" },
    { label: "Jainism", value: "Jainism" },
    { label: "Sikhism", value: "Sikhism" },
    { label: "Judaism", value: "Judaism" },
    { label: "Zoroastrianism", value: "Zoroastrianism" },
    { label: "Atheism/Agnosticism", value: "Atheism/Agnosticism" },
    { label: "Doesn’t matter", value: "Doesn’t matter" },
  ];
  return (
    <View style={{ marginBottom: 10 }}>
      <Dropdown
        style={dropdown}
        placeholderStyle={placeholderStyle}
        selectedTextStyle={selectedTextStyle}
        inputSearchStyle={inputSearchStyle}
        containerStyle={dropDownContainer}
        itemTextStyle={dropDownText}
        iconStyle={iconStyle}
        activeColor={Colors.primary600}
        data={religions}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={"Select your religion"}
        searchPlaceholder="Search..."
        value={value}
        onChange={(item) => {
          setValue(item.value);
        }}
      />
    </View>
  );
};

export default EditReligion;
