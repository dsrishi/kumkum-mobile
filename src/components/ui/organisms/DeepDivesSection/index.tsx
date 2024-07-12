import { Text, View } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC } from "react";
import styles from "./styles";

const DeepDivesSection: FC = () => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Deep Dives</Text>
        </View>
      </View>
      <EditProfileCard
        title="Education"
        option="Bachelor's Degree"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Career"
        option="MEP Engineer"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="My Religion"
        option="Hindu"
        isQuestion
        enableEdit
      />
      <EditProfileCard
        title="Interested religion to connect with"
        option="Hindu"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Believe in Horoscope"
        option="I am not sure, let's give it a try"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Birth Location"
        option="Kandy"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Birth Time"
        option="10.41 AM"
        isQuestion
        enableEdit
      />
    </View>
  );
};

export default DeepDivesSection;
