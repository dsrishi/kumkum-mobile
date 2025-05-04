import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import DatePicker from "react-native-date-picker";
import styles from "../styles";
import dayjs from "dayjs";
import { View } from "react-native";

interface Props {
  dateOfBirth: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditBirthTime: FC<Props> = ({ dateOfBirth, setValue }) => {

  const { datePickerView } = styles();

  const setTime = (date: Date) => {
    const birthDate = dayjs(dateOfBirth).format("YYYY-MM-DD HH:mm:ss");
    const time = dayjs(date).format("HH:mm:ss");
    const splitDate = birthDate.split(" ");
    const newDate = `${splitDate[0]} ${time}`;
    setValue(newDate);
  };

  return (
    <View style={{
      justifyContent: "center",
      alignItems: "center",
     
    }}>
      <DatePicker
        style={datePickerView}
        mode={"time"}
        theme={"dark"}
        date={dayjs(dateOfBirth).toDate()}
        onDateChange={setTime}
        is24hourSource={"locale"}
      />
    </View>
  );
};

export default EditBirthTime;
