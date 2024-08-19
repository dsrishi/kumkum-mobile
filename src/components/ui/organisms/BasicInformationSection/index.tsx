import { Text, View } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC } from "react";
import ImageSectionList from "../ImageSectionList";
import { ProfilePictureType } from "../../../../dataTypes";
import styles from "./styles";

interface Props {
  images: ProfilePictureType[];
}

const BasicInformationSection: FC<Props> = ({ images }) => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Basic Information</Text>
          <Text style={subheading}>Photos</Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <ImageSectionList images={images} />
        </View>
      </View>
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Bio"
        description="Hiking enthusiast & sushi lover 🍥🥢 seeks a partner-in-crime! Software Engineer seeking active & kind partner. Up for adventures 🏂 (weekends!) & relaxation (movie nights - sci-fi fan!). Gym regular, open to serious relationship. 💌 Equality & environment matter!|"
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Email Address"
        description="Verify your email to easily recover your account when needed."
        enableEdit
        enableVerifySuccess
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Phone number"
        description="Verify your phone to help us fight fake profiles and build trust."
        enableEdit
        enableVerify
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="For whom are you looking for a match?"
        option="For Myself"
        enableQuestion
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Share your location to find nearby matches!"
        option="Shared / Precise (Off)"
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Name"
        option="Arvi Bhala Muththusami"
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Display Name"
        option="Bhala_sami"
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Gender"
        option="I’m a Man"
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Looking to connect with a"
        option="Woman"
        enableEdit
        isQuestion
      />
      <View style={whiteDivider}></View>
      <EditProfileMultipleCard
        title1="Birth Day"
        title2="Birth Day Visibility"
        description1="12/02/1990"
        description2="Not visible to the Public."
        enableEdit
      />
    </View>
  );
};

export default BasicInformationSection;
