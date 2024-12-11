import { Text, View } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC, useEffect, useState } from "react";
import styles from "./styles";
import EditProfileModal from "../../molecules/EditProfileModal";
import { MainProfileType } from "../../../../dataTypes";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import dayjs from "dayjs";
import React from "react";


interface Props {
  setIsProfileUpdated: (isUpdated: boolean) => void;
}

const DeepDivesSection: FC<Props> = ({setIsProfileUpdated}) => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>("");
  const [profileData, setProfileData] = useState<MainProfileType>();
  const [updateCompleted, setUpdateCompleted] = useState<boolean>(false);
  const fetchProfileData = async () => {
    await getProfileData()
      .then((res) => {
        if (res.data) {
          const data = { ...res.data[0] };
          setProfileData(data);
        } else {
          console.log("Error fetching profile data");
        }
      })
      .catch((err) => {
        console.log("Error fetching profile data");
      });
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  useEffect(() => {
    if (updateCompleted) {
      fetchProfileData();
      setUpdateCompleted(false);
    }
  }, [updateCompleted]);

  const hideInfoModal = () => {
    setModalVisible(false);
  };
  const handleEdit = (property: string) => {
    setEditTitle(property);
    setModalVisible(true);
  };

  const setHoroscopeBelief = (horoscopePref: string) => {
    if (horoscopePref === "IDontBelieveInHoroscopes") {
      return "I don't believe in horoscopes";
    } else if (horoscopePref === "IStronglyBelieveInHoroscopes") {
      return "I strongly believe in horoscopes";
    } else if (horoscopePref === "IAmNotSureLetsGiveItATry") {
      return "I am not sure, let's give it a try";
    } else {
      return "Add your horoscope belief";
    }
  };

  const birthTime = dayjs(profileData?.dateOfBirth).format("hh:mm A")
  // console.log('birthTime', birthTime, profileData?.dateOfBirth);
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Deep Dives</Text>
        </View>
      </View>
      <EditProfileCard
        title="Education"
        option={profileData?.education}
        handleEdit={() => handleEdit("Education")}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Career"
        option={profileData?.career}
        handleEdit={() => handleEdit("Career")}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="My Religion"
        option={profileData?.religion}
        handleEdit={() => handleEdit("Religion")}
        isQuestion
        enableEdit
      />
      <EditProfileCard
        title="Interested religion to connect with"
        option={
          profileData?.religionPref === "dosentMatter"
            ? `Doesn't matter`
            : profileData?.religionPref
        }
        handleEdit={() => handleEdit("Interested religion to connect with")}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Believe in Horoscope"
        option={setHoroscopeBelief(profileData?.horoscopePref!)}
        handleEdit={() => handleEdit("Horoscope belief")}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      {profileData?.horoscopePref !== "IDontBelieveInHoroscopes" && (
        <>
          <EditProfileCard
            title="Birth Location"
            option={profileData?.birthPlace}
            handleEdit={() => handleEdit("Birth Location")}
            isQuestion
            enableEdit
          />
          <View style={whiteDivider}></View>
          <EditProfileCard
            title="Birth Time"
            option={birthTime}
            handleEdit={() => handleEdit("Birth Time")}
            isQuestion
            enableEdit
          />
          <View style={whiteDivider}></View>
        </>
      )}

      <EditProfileCard
        title="Height(cm)"
        option={profileData?.height?.toString()}
        handleEdit={() => handleEdit("Height")}
        isQuestion
        enableEdit
      />

      <EditProfileModal
        title={editTitle}
        visible={modalVisible}
        hideModal={hideInfoModal}
        profileData={profileData!}
        setUpdateCompleted={setUpdateCompleted}
        setIsProfileUpdated={setIsProfileUpdated}
      />
    </View>
  );
};

export default DeepDivesSection;
