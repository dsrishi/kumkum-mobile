import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import { Colors } from "../../../../../../globalStyles";
import DatePicker from "react-native-date-picker";
import styles from "../styles";
import dayjs from "dayjs";
import { View } from "react-native";
import moment from "moment";

interface Props {
  dateOfBirth: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditBirthTime: FC<Props> = ({ dateOfBirth, setValue }) => {
  const __date = moment(dateOfBirth+".000Z").toDate();
  const { datePickerView } = styles();

  const setTime = (date: Date) => {
    const birthDate = dayjs(dateOfBirth).format("YYYY-MM-DD");
    const formattedTime = date.toISOString()?.split("T")[1].split(".")[0];
    setValue(birthDate+" "+formattedTime);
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
        date={__date}
        onDateChange={setTime}
        is24hourSource={"locale"}
        timeZoneOffsetInMinutes={0}
      />
    </View>
  );
};

export default EditBirthTime;
