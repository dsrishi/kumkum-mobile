import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";

interface Props {
  checked: string;
  setChecked: React.Dispatch<React.SetStateAction<string>>;
  religion: string;
}

const EditReligionLooking: FC<Props> = ({ checked, setChecked,religion }) => {
  const {
    subHeading,
    radioButtonItemWrapper,
    radioButtonText,
  } = styles();
  return (
    <View >
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value={religion}
          status={checked === religion ? "checked" : "unchecked"}
          onPress={() => setChecked(religion)}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>{religion}</Text>
      </View>
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value="dosentMatter"
          status={checked === "dosentMatter" ? "checked" : "unchecked"}
          onPress={() => setChecked("dosentMatter")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>Doesn't matter</Text>
      </View>
    </View>
  );
};

export default EditReligionLooking;
