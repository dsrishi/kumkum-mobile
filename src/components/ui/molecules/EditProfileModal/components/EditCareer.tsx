import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";
import { Dropdown } from "react-native-element-dropdown";
import DTextInput from "../../../atoms/DTextInput";

interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditCareer: FC<Props> = ({
  value,
  setValue,
  inputValue,
  setInputValue,
}) => {
  const {
    dropdown,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
    inputWrapper,
  } = styles();

  const careerSuggestions = [
    { label: "Software Engineer", value: "Software Engineer" },
    { label: "Data Scientist", value: "Data Scientist" },
    { label: "Mechanical Engineer", value: "Mechanical Engineer" },
    { label: "Graphic Designer", value: "Graphic Designer" },
    { label: "Marketing Manager", value: "Marketing Manager" },
    { label: "Financial Analyst", value: "Financial Analyst" },
    { label: "Civil Engineer", value: "Civil Engineer" },
    { label: "Nurse Practitioner", value: "Nurse Practitioner" },
    {
      label: "Human Resources Specialist",
      value: "Human Resources Specialist",
    },
    { label: "Project Manager", value: "Project Manager" },
    { label: "My career is not listed", value: "not_listed" },
  ];

  const isCareerIncludes = careerSuggestions.some((career) => {
    return career.value === value;
  });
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
        data={careerSuggestions}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={"Select your career"}
        searchPlaceholder="Search..."
        value={value}
        onChange={(item) => {
          setValue(item.value);
        }}
      />
      {value && (value === "not_listed" || !isCareerIncludes) ? (
        <View style={inputWrapper}>
          {!isCareerIncludes ? (
            <DTextInput
              placeholder="Type your career"
              value={value}
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => setInputValue(text)}
            />
          ) : (
            <DTextInput
              placeholder="Type your career"
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => setInputValue(text)}
            />
          )}
        </View>
      ) : null}
    </View>
  );
};

export default EditCareer;
