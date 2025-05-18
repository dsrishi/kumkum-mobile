import { Text, View } from "react-native";
import EditProfileCard from "../../molecules/EditProfileCard";
import { FC, useState } from "react";
import styles from "./styles";
import EditProfileModal from "../../molecules/EditProfileModal";
import dayjs from "dayjs";
import React from "react";
import { useGlobalContext } from "../../../../context/globalStore";
import { EditProfileEnum } from "../../../../types/EditProfile";

const DeepDivesSection: FC = () => {
  const { heading, headingWrapper, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editInfo, setEditInfo] = useState<{
    title: string;
    type: EditProfileEnum;
  }>();
  const { profileData } = useGlobalContext();

  const hideInfoModal = () => {
    setModalVisible(false);
  };
  const handleEdit = (property: string, type: EditProfileEnum) => {
    setEditInfo({
      title: property,
      type: type,
    });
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

  const birthTime = dayjs(profileData?.dateOfBirth).format("hh:mm A");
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
        handleEdit={() => handleEdit("Education", EditProfileEnum.Education)}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Career"
        option={profileData?.career}
        handleEdit={() => handleEdit("Career", EditProfileEnum.Career)}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="My Religion"
        option={profileData?.religion}
        handleEdit={() => handleEdit("Religion", EditProfileEnum.MyReligion)}
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Interested religion to connect with"
        option={
          profileData?.religionPref === "dosentMatter"
            ? `Doesn't matter`
            : profileData?.religionPref
        }
        handleEdit={() =>
          handleEdit(
            "Interested religion to connect with",
            EditProfileEnum.InterestedReligionToConnectWith
          )
        }
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      <EditProfileCard
        title="Believe in Horoscope"
        option={setHoroscopeBelief(profileData?.horoscopePref!)}
        handleEdit={() =>
          handleEdit("Horoscope belief", EditProfileEnum.HoroscopeBelief)
        }
        isQuestion
        enableEdit
      />
      <View style={whiteDivider}></View>
      {profileData?.horoscopePref !== "IDontBelieveInHoroscopes" && (
        <>
          <EditProfileCard
            title="Birth Location"
            option={profileData?.birthPlace}
            handleEdit={() =>
              handleEdit("Birth Location", EditProfileEnum.BirthLocation)
            }
            isQuestion
            enableEdit
          />
          <View style={whiteDivider}></View>
          <EditProfileCard
            title="Birth Time"
            option={birthTime}
            handleEdit={() =>
              handleEdit("Birth Time", EditProfileEnum.BirthTime)
            }
            isQuestion
            enableEdit
          />
          <View style={whiteDivider}></View>
        </>
      )}

      <EditProfileCard
        title="Height(cm)"
        option={profileData?.height?.toString()}
        handleEdit={() => handleEdit("Height", EditProfileEnum.Height)}
        isQuestion
        enableEdit
      />

      <EditProfileModal
        type={editInfo?.type!}
        title={editInfo?.title}
        visible={modalVisible}
        hideModal={hideInfoModal}
      />
    </View>
  );
};

export default DeepDivesSection;
