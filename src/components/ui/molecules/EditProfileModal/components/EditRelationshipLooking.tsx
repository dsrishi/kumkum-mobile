import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { ScrollView, Text, View } from "react-native";
import { RadioButton } from "react-native-paper";
import styles from "../styles";
import { Dropdown } from "react-native-element-dropdown";
import DTextInput from "../../../atoms/DTextInput";
import QuestionSection from "../../QuestionSection";
import { QuestionType } from "../../../../../dataTypes";
import { getQuickPicsAnswers, getQuickPicsQuestions } from "../../../../../services/ProfileServices/ProfileService";

interface Props {
  // value: string;
  // setValue: React.Dispatch<React.SetStateAction<string>>;
  // inputValue: string;
  // setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

const EditRelationshipLooking: FC = () => {
  // const {
  //   dropdown,
  //   placeholderStyle,
  //   selectedTextStyle,
  //   iconStyle,
  //   inputSearchStyle,
  //   dropDownContainer,
  //   dropDownText,
  //   inputWrapper,
  // } = styles();
  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: { questionId: string; selectedOptions: string[] };
  }>({});
  const [quickPicksQuestions, setQuickPicksQuestions] = useState<any[]>([]);
  const [quickPicksAnswers, setQuickPicksAnswers] = useState<any[]>([]);
  const fetchQuickPicksQuestions = async () => {
    await getQuickPicsQuestions().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        console.log('setQuickPicksQuestions', res.data);
        setQuickPicksQuestions(res.data || []);
      }
    });
  };

  const fetchQuickPicksAnswers = async () => {
    await getQuickPicsAnswers().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        console.log('setQuickPicksAnswers', res.data);
        setQuickPicksAnswers(res.data || []);
      }
    });
  };

  useEffect(() => {
    fetchQuickPicksQuestions();
    fetchQuickPicksAnswers();
  }, []);
  const getQuickPickQuestionsAndAnswersWithQuestionType = () => {
    let questionsAndAnswersWithQuestionType: QuestionType[] = [];
    quickPicksQuestions.slice(0, 7).forEach((question, index) => {
      let options = quickPicksAnswers.filter(
        (answer) => answer.quickPickId === question.id
      );
      questionsAndAnswersWithQuestionType.push({
        question: question,
        options: options,
        isEnablePreferNotToSay: index >= 3,
        multipleSelection: false,
      });
    });

    return questionsAndAnswersWithQuestionType;
  };

  const getFavoriteQuestionsAndAnswersWithQuestionType = () => {
    let questionsAndAnswersWithQuestionType: QuestionType[] = [];
    quickPicksQuestions.slice(7).forEach((question) => {
      let options = quickPicksAnswers.filter(
        (answer) => answer.quickPickId === question.id
      );
      questionsAndAnswersWithQuestionType.push({
        question: question,
        options: options,
        isEnablePreferNotToSay: true,
        multipleSelection: true,
      });
    });

    return questionsAndAnswersWithQuestionType;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 40 }}>
      <QuestionSection
        data={getQuickPickQuestionsAndAnswersWithQuestionType()}
        setSelection={setSelectedOptions}
      />
    </ScrollView>
  );
};

export default EditRelationshipLooking;
