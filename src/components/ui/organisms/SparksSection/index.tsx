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
  getQuestionById,
} from "../../../../services/ProfileServices/ProfileService";
import EditProfileSparkModal from "../../molecules/EditProfileSparkModal";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  setIsProfileUpdated: (isUpdated: boolean) => void;
}
const SparksSection: FC<Props> = ({ setIsProfileUpdated }) => {
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>("");
  const [add, setAdd] = useState<boolean>(false);
  const [profileQuickPickData, setProfileQuickPickData] = useState<
    ProfileQuickPickType[]
  >([]);
  const [isMultipleSelection, setIsMultipleSelection] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [profileData, setProfileData] = useState<ProfileQuickPickType[]>();
  const [quickPickId, setQuickPickId] = useState<string>("");
  const [updateCompleted, setUpdateCompleted] = useState<boolean>(false);
  const [isEnablePreferNotToSay, setIsEnablePreferNotToSay] =
    useState<boolean>(false);
  const fetchProfileQuickPicks = async () => {
    setIsLoading(true);
    await getProfileQuickPicks()
      .then(async (res) => {
        if (res.data) {
          setProfileQuickPickData(
            res.data as unknown as ProfileQuickPickType[]
          );
        } else {
          console.log("Error fetching profile data");
        }
      })
      .catch((err) => {
        console.log("Error fetching profile data");
      })
      .finally(() => {
        setTimeout(() => {
          setIsLoading(false);
        }, 100);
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
    setIsMultipleSelection(false);
  };
  const handleEdit = async (question: string, property: string) => {
    if (property === "Workout habit") {
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Body Shape") {
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Drink Habit") {
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Smoke Habit") {
      setIsEnablePreferNotToSay(true);
    }
    if (property === "most passionate about?") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }

    if (property === "Favorite way to spend a weekend?") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Go-to method for relaxation?") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Outdoor activity do you enjoy the most?") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Favorite movie genre to watch on a cozy night in.") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (property === "Favorite cuisines?") {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }

    setEditTitle(property);
    const { data, error } = await getQuestionById(question);
    setQuickPickId(data?.id || "");
    const _profileQuickPick =
      profileQuickPickData?.filter(
        (item) =>
          item.quick_picks?.question?.trim()?.toLowerCase() ===
          question?.trim()?.toLowerCase()
      ) || [];
    setProfileData(_profileQuickPick);
    setModalVisible(true);
  };

  const findProfileQuickPickByQuestion = (
    question: string,
    isMultiple: boolean
  ): string[] => {
    const _profileQuickPick =
      profileQuickPickData?.filter(
        (item) =>
          item.quick_picks?.question?.trim()?.toLowerCase() ===
          question?.trim()?.toLowerCase()
      ) || [];
    const answers = isMultiple
      ? _profileQuickPick?.map((picks) => picks?.quick_pick_answers)
      : null;

    const data =
      isMultiple && Array.isArray(answers)
        ? answers
            .flat()
            .map((pick) => (pick as QuickPickAnswerType)?.answer)
            .filter(Boolean)
        : [
            (_profileQuickPick[0]?.quick_pick_answers as QuickPickAnswerType)
              ?.answer,
          ].filter(Boolean);
    return data || [];
  };

  const wrapperEditComponent = (title: string, question: string) => {
    const data = findProfileQuickPickByQuestion(title, false)[0];
    return (
      <EditProfileCard
        title={title}
        option={data}
        handleEdit={() => handleEdit(title, question)}
        handleAdd={() => {
          setAdd(true);
          handleEdit(title, question);
        }}
        isQuestion={data ? true : false}
        enableEdit={data ? true : false}
        enableAdd={data ? false : true}
      />
    );
  };

  const wrapperEditMultipleComponent = (title: string, question: string) => {
    const data = findProfileQuickPickByQuestion(title, true);
    return (
      <EditProfileMultipleCard
        title={title}
        options={data}
        handleEdit={() => handleEdit(title, question)}
        handleAdd={() => {
          setAdd(true);
          handleEdit(title, question);
        }}
        isQuestion
        enableEdit={data?.length > 0}
        enableAdd={data?.length === 0}
      />
    );
    // const wrapperEditMultipleComponent = () => {
    //   const data = findProfileQuickPickByQuestion("What cause are You passionate About?", true)
    //   return  <EditProfileMultipleCard
    //   mainTitle="What cause are you most passionate about?"
    //   option1={data[0] || ""}
    //   option2={data[1] || ""}
    //   handleEdit={() => handleEdit('What cause are You passionate About?','most passionate about?')}
    //   isQuestion
    //   enableEdit
    // />
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, marginTop: 10 }}>
        <View style={headingWrapper}>
          <Text style={heading}>Sparks</Text>
        </View>
      </View>
      {wrapperEditComponent(
        "What type of relationship are you looking for?",
        "the type of relationship looking for"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(
        "What is your Marital status?",
        "the Marital Status"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(
        "What is your ideal partner's marital status?",
        "ideal Partner’s Marital Status"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you workout?", "Workout habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("What is your body shape?", "Body Shape")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you Drink?", "Drink Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent("Do you Smoke?", "Smoke Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "What's Your favourite way to spend a Weekend?",
        "Favorite way to spend a weekend?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "What's your go-to method for relaxation?",
        "Go-to method for relaxation?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "What Outdoor Activity do you enjoy the most?",
        "Outdoor activity do you enjoy the most?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "Pick Your favourite movie genre to watch on a cozy night in.",
        "Favorite movie genre to watch on a cozy night in."
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "What is Your favourite Cuisines?",
        "Favorite cuisines?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        "What cause are You passionate About?",
        "most passionate about?"
      )}
      <View style={whiteDivider}></View>

      <EditProfileSparkModal
        title={editTitle}
        visible={modalVisible}
        isAdd={add}
        hideModal={hideInfoModal}
        profileData={profileData!}
        questionId={quickPickId}
        setUpdateCompleted={setUpdateCompleted}
        isEnablePreferNotToSay={isEnablePreferNotToSay}
        isMultipleSelection={isMultipleSelection}
        mainIsLoading={isLoading}
        setIsProfileUpdated={setIsProfileUpdated}
      />
    </View>
  );
};

export default SparksSection;
