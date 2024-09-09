import { Text, View } from "react-native";

import EditProfileCard from "../../molecules/EditProfileCard";
import EditProfileMultipleCard from "../../molecules/EditProfileMultipleCard";
import { FC, useEffect, useState } from "react";
import styles from "./styles";
import {
  ProfileQuickPickType,
  QuickPickAnswerType,
} from "../../../../dataTypes";
import {
  getProfileQuickPicks,
} from "../../../../services/ProfileServices/ProfileService";
import EditProfileSparkModal from "../../molecules/EditProfileSparkModal";

const SparksSection: FC = () => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>("");
  const [add, setAdd] = useState<boolean>(false);
  const [profileQuickPickData, setProfileQuickPickData] = useState<
    ProfileQuickPickType[]
  >([]);

  const [profileData, setProfileData] = useState<
  ProfileQuickPickType
>();
  const [updateCompleted, setUpdateCompleted] = useState<boolean>(false);
  const [isEnablePreferNotToSay, setIsEnablePreferNotToSay] = useState<boolean>(false);
  const fetchProfileQuickPicks = async () => {
    await getProfileQuickPicks()
      .then(async (res) => {
        if (res.data) {
          setProfileQuickPickData(res.data as unknown as ProfileQuickPickType[]);
        } else {
          console.log("Error fetching profile data");
        }
      })
      .catch((err) => {
        console.log("Error fetching profile data");
      });
  };


  useEffect(() => {
    fetchProfileQuickPicks();
  }, []);

  useEffect(() => {
    if (updateCompleted) {
      fetchProfileQuickPicks();
      setUpdateCompleted(false);
    }
  }, [updateCompleted]);

  const hideInfoModal = () => {
    setModalVisible(false);
  };
  const handleEdit = (question:string,property: string) => {
    if(property === "Workout habit"){
      setIsEnablePreferNotToSay(true)
    }
    if(property === "Body Shape"){
      setIsEnablePreferNotToSay(true)
    }
    if(property === "Drink Habit"){
      setIsEnablePreferNotToSay(true)
    }
    if(property === "Smoke Habit"){
      setIsEnablePreferNotToSay(true)
    }
    setEditTitle(property);
    const _profileQuickPick = profileQuickPickData.find(
      (item) => item.quick_picks?.question?.trim()?.toLowerCase() === question?.trim()?.toLowerCase()
    );
    setProfileData(_profileQuickPick)
    setModalVisible(true);
  };


  const findProfileQuickPickByQuestion =  (question: string) : string[] => {
    const _profileQuickPick = profileQuickPickData.find(
      (item) => item.quick_picks?.question?.trim()?.toLowerCase() === question?.trim()?.toLowerCase()
    );
    const answers = _profileQuickPick?.quick_pick_answers;
    const data = Array.isArray(answers) ? 
    (answers && answers?.length > 0) ? answers!.map((item) => item.answer) : [] 
    : [(_profileQuickPick?.quick_pick_answers as QuickPickAnswerType)?.answer];
    return data
  };

  const wrapperEditComponent = (title: string, question: string) => {
    const data = findProfileQuickPickByQuestion(title)[0]
    return (<EditProfileCard
        title={title}
        option={data}
        handleEdit={() => handleEdit(title,question)}
        handleAdd={() => {setAdd(true); handleEdit(title,question);}}
        isQuestion={data ? true : false}
        enableEdit={data ? true : false}
        enableAdd={data ? false : true}
      />)
  }

  const wrapperEditMultipleComponent = () => {
    const data = findProfileQuickPickByQuestion("What cause are You passionate About?")
    return  <EditProfileMultipleCard
    mainTitle="What cause are you most passionate about?"
    option1={data[0] || ""}
    option2={data[1] || ""}
    handleEdit={() => handleEdit('What cause are you most passionate about?','Most passionate about?')}
    isQuestion
    enableEdit
  />
  }
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Sparks</Text>
        </View>
      </View>
      {wrapperEditComponent("What type of relationship are you looking for?", "the type of relationship looking for")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What is your Marital status?", "the Marital Status")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What is your ideal partner's marital status?", "ideal Partner’s Marital Status")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you workout?", "Workout habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What is your body shape?", "Body Shape")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you Drink?", "Drink Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you Smoke?", "Smoke Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What's your favorite way to spend a weekend?", "Favorite way to spend a weekend?")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What's your go-to method for relaxation?", "Go-to method for relaxation?")}
      <View style={whiteDivider}></View>
      {
        wrapperEditComponent("What outdoor activity do you enjoy the most?", "Outdoor activity do you enjoy the most?")
      }
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Pick your favorite movie genre to watch on a cozy night in.", "Favorite movie genre to watch on a cozy night in.")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What are your favorite cuisines?", "Favorite cuisines?")}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent()}
      <View style={whiteDivider}></View>

      <EditProfileSparkModal
        title={editTitle}
        visible={modalVisible}
        isAdd={add}
        hideModal={hideInfoModal}
        profileData={profileData!}
        setUpdateCompleted={setUpdateCompleted}
        isEnablePreferNotToSay={isEnablePreferNotToSay}
      />
    </View>
  );
};

export default SparksSection;
