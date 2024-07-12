import { Text, View } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC } from "react";
import styles from "./styles";

const SparksSection: FC = () => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Sparks</Text>
        </View>
      </View>
      <EditProfileCard
        title="What type of relationship are you looking for?"
        option="Something casual"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="What is your Marital status?"
        option="Single"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="What is your ideal partner's marital status?"
        option="Single"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Do you workout?"
        option="Yes, often"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard title="What is your body shape?" enableAdd />
      <View style={whiteDivider}></View>
      <EditProfileCard title="Do you Drink?" enableAdd />
      <View style={whiteDivider}></View>
      <EditProfileCard title="Do you Smoke?" enableAdd />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="What's your favorite way to spend a weekend?"
        option="Relaxing at home"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="What's your go-to method for relaxation?"
        option="Spend time in nature"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="What outdoor activity do you enjoy the most?"
        enableAdd
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Pick your favorite movie genre to watch on a cozy night in."
        enableAdd
      />
      <View style={whiteDivider}></View>
      <EditProfileCard title="What are your favorite cuisines?" enableAdd />
      <View style={whiteDivider}></View>
      <EditProfileMultipleCard
        mainTitle="What cause are you most passionate about?"
        option1="Social justice"
        option2="Animal welfare"
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
    </View>
  );
};

export default SparksSection;
