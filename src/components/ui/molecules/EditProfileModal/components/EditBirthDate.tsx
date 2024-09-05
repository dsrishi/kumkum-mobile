import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import DatePicker from "react-native-date-picker";
import styles from "../styles";
import dayjs from "dayjs";

interface Props {
  dateOfBirth: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditBirthDate: FC<Props> = ({ dateOfBirth, setValue }) => {
  const { datePickerView } = styles();
  const setTime = (date: Date) => {
    const birthDate = dayjs(dateOfBirth).format("YYYY-MM-DD HH:mm:ss");
    const changedDate = dayjs(date).format("YYYY-MM-DD");
    const splitDate = birthDate.split(" ");
    const newDate = `${changedDate} ${splitDate[1]}`;
    setValue(newDate);
  };

  return (
    <>
      <DatePicker
        style={datePickerView}
        mode={"date"}
        theme={"dark"}
        date={dayjs(dateOfBirth).toDate()}
        onDateChange={setTime}
        is24hourSource={"locale"}
      />
    </>
  );
};

export default EditBirthDate;
