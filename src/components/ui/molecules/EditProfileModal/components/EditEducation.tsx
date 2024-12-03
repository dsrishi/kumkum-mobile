import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";

interface Props {
  checked: string;
  setChecked: React.Dispatch<React.SetStateAction<string>>;
}

const EditEducation: FC<Props> = ({ checked, setChecked }) => {
  const {
    subHeading,
    radioButtonItemWrapper,
    radioButtonText,
  } = styles();
  return (
    <View >
      <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="School"
              status={checked === "School" ? "checked" : "unchecked"}
              onPress={() => setChecked("School")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>School Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Vocational"
              status={checked === "Vocational" ? "checked" : "unchecked"}
              onPress={() => setChecked("Vocational")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Vocational/Technical Education</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Diploma"
              status={checked === "Diploma" ? "checked" : "unchecked"}
              onPress={() => setChecked("Diploma")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Diploma/Certificate Course</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Bachelor's"
              status={checked === "Bachelor's" ? "checked" : "unchecked"}
              onPress={() => setChecked("Bachelor's")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Bachelor's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Master's"
              status={checked === "Master's" ? "checked" : "unchecked"}
              onPress={() => setChecked("Master's")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Master's Degree</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value="Doctoral"
              status={checked === "Doctoral" ? "checked" : "unchecked"}
              onPress={() => setChecked("Doctoral")}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>Doctoral Degree</Text>
          </View>
    </View>
  );
};

export default EditEducation;
