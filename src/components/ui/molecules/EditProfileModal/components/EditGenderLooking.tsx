import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";

interface Props {
  checked: string;
  setChecked: React.Dispatch<React.SetStateAction<string>>;
}

const EditGenderLooking: FC<Props> = ({ checked, setChecked }) => {
  const {
    subHeading,
    radioButtonItemWrapper,
    radioButtonText,
  } = styles();
  return (
    <View >
      <View style={{ paddingBottom: 8 }}>
        <Text style={subHeading}>Preferences lead to better connections,</Text>
      </View>
      <View style={[radioButtonItemWrapper,{
        marginBottom: 0
      }]}>
        <RadioButton.Android
          value="Male"
          status={checked === "Male" ? "checked" : "unchecked"}
          onPress={() => setChecked("Male")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>Man</Text>
      </View>
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value="Female"
          status={checked === "Female" ? "checked" : "unchecked"}
          onPress={() => setChecked("Female")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>Woman</Text>
      </View>
    </View>
  );
};

export default EditGenderLooking;
