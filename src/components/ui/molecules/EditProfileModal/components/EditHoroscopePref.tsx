import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";

interface Props {
  checked: string;
  setChecked: React.Dispatch<React.SetStateAction<string>>;
}

const EditHoroscopePref: FC<Props> = ({ checked, setChecked }) => {
  const {
    subHeading,
    radioButtonItemWrapper,
    radioButtonText,
  } = styles();
  return (
    <View >
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value="IDontBelieveInHoroscopes"
          status={checked === "IDontBelieveInHoroscopes" ? "checked" : "unchecked"}
          onPress={() => setChecked("IDontBelieveInHoroscopes")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>I don't believe in horoscopes</Text>
      </View>
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value="IStronglyBelieveInHoroscopes"
          status={checked === "IStronglyBelieveInHoroscopes" ? "checked" : "unchecked"}
          onPress={() => setChecked("IStronglyBelieveInHoroscopes")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>I strongly believe in horoscopes</Text>
      </View>
      <View style={radioButtonItemWrapper}>
        <RadioButton.Android
          value="IAmNotSureLetsGiveItATry"
          status={checked === "IAmNotSureLetsGiveItATry" ? "checked" : "unchecked"}
          onPress={() => setChecked("IAmNotSureLetsGiveItATry")}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>I am not sure, let's give it a try</Text>
      </View>
    </View>
  );
};

export default EditHoroscopePref;
