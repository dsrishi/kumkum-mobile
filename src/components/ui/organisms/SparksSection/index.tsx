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
import { Question, QuickPickQuestionID } from "../../../../types/QuickPicks";

const SparksSection: FC = () => {
  const { qutionsAndAnswers, setQutionsAndAnswers, profileData } =
    useGlobalContext();
  const { heading, headingWrapper, subheading, whiteDivider } = styles();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>("");
  const [add, setAdd] = useState<boolean>(false);

  const [isMultipleSelection, setIsMultipleSelection] =
    useState<boolean>(false);

  const [isEnablePreferNotToSay, setIsEnablePreferNotToSay] =
    useState<boolean>(false);

  const [quetion, setQuestion] = useState<Question>();

  const hideInfoModal = () => {
    setModalVisible(false);
    setIsMultipleSelection(false);
  };
  const handleEdit = async (
    question: Question,
    id: QuickPickQuestionID,
    property: string
  ) => {
    setEditTitle(property);
    setQuestion(question);

    if (id === QuickPickQuestionID.WORKOUT) {
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.BODY_SHAPE) {
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.DRINKING) {
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.SMOKING) {
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.PASSIONATE_CAUSE) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }

    if (id === QuickPickQuestionID.WEEKEND_ACTIVITY) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.RELAXATION_METHOD) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.OUTDOOR_ACTIVITY) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.MOVIE_GENRE) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }
    if (id === QuickPickQuestionID.CUISINE) {
      setIsMultipleSelection(true);
      setIsEnablePreferNotToSay(true);
    }

    setModalVisible(true);
  };

  const findProfileQuickPickByQuestion = (
    id: QuickPickQuestionID
  ): Question | null => {
    const question = qutionsAndAnswers?.find((item) => item?.id === id);

    return question ? question : null;
  };

  const wrapperEditComponent = (id: QuickPickQuestionID, question: string) => {
    const data = findProfileQuickPickByQuestion(id);
    if (!data) {
      return null;
    }
    return (
      <EditProfileCard
        title={data?.question!}
        option={data?.answers?.[0]?.answer?.answer!}
        handleEdit={() => handleEdit(data, id, question)}
        handleAdd={() => {
          setAdd(true);
          handleEdit(data, id, question);
        }}
        isQuestion={data ? true : false}
        enableEdit={data ? true : false}
        enableAdd={data ? false : true}
      />
    );
  };

  const wrapperEditMultipleComponent = (
    id: QuickPickQuestionID,
    question: string
  ) => {
    const data = findProfileQuickPickByQuestion(id)!;
    return (
      <EditProfileMultipleCard
        title={data?.question}
        options={data?.answers?.map((item) => item.answer.answer)!}
        handleEdit={() => handleEdit(data, id, question)}
        handleAdd={() => {
          setAdd(true);
          handleEdit(data, id, question);
        }}
        isQuestion
        enableEdit={data?.answers && data?.answers?.length! > 0}
        enableAdd={data?.answers && data?.answers?.length! === 0}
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
        QuickPickQuestionID.RELATIONSHIP_TYPE,
        "the type of relationship looking for"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(
        QuickPickQuestionID.MARITAL_STATUS,
        "the Marital Status"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(
        QuickPickQuestionID?.IDEAL_PARTNER_MARITAL_STATUS,
        "ideal Partner’s Marital Status"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(QuickPickQuestionID?.WORKOUT, "Workout habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(QuickPickQuestionID.BODY_SHAPE, "Body Shape")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(QuickPickQuestionID.DRINKING, "Drink Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditComponent(QuickPickQuestionID.SMOKING, "Smoke Habit")}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.WEEKEND_ACTIVITY,
        "Favorite way to spend a weekend?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.RELAXATION_METHOD,
        "Go-to method for relaxation?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.OUTDOOR_ACTIVITY,
        "Outdoor activity do you enjoy the most?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.MOVIE_GENRE,
        "Favorite movie genre to watch on a cozy night in."
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.CUISINE,
        "Favorite cuisines?"
      )}
      <View style={whiteDivider}></View>
      {wrapperEditMultipleComponent(
        QuickPickQuestionID.PASSIONATE_CAUSE,
        "most passionate about?"
      )}
      <View style={whiteDivider}></View>

      {modalVisible && (
        <EditProfileSparkModal
          title={editTitle}
          visible={modalVisible}
          isAdd={add}
          hideModal={hideInfoModal}
          quetion={quetion!}
          isEnablePreferNotToSay={isEnablePreferNotToSay}
          isMultipleSelection={isMultipleSelection}
        />
      )}
    </View>
  );
};

export default SparksSection;
