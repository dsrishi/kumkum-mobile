import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import DatePicker from "react-native-date-picker";
import styles from "../styles";
import dayjs from "dayjs";
import { Text, View } from "react-native";
import { Checkbox } from "react-native-paper";

interface Props {
  dob: string;
  value: boolean;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
}

const EditBirthDateVisibility: FC<Props> = ({ value, setValue, dob }) => {
  const { subHeading, radioButtonItemWrapper, radioButtonText } = styles();
  return (
    <View style={{ paddingBottom: 20 }}>
      <Text style={subHeading}>Birthday - {dayjs(dob).format("MM/DD/YYYY")}</Text>
      <View style={{paddingVertical:10}} />
      <View style={radioButtonItemWrapper}>
        <Checkbox.Android
          status={value ? "checked" : "unchecked"}
          onPress={() => setValue(!value)}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text style={radioButtonText}>Ok, Make my birthday public.</Text>
      </View>
    </View>
  );
};

export default EditBirthDateVisibility;
