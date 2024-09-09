import React, { FC, useEffect, useState } from "react";
import { Colors } from "../../../../../../globalStyles";
import { ScrollView, Text, View } from "react-native";
import QuestionSection from "../QuestionSection";
import { ProfileQuickPickType, QuestionType } from "../../../../../dataTypes";
import {
  getQuickPicsAnswers,
  getQuickPicsQuestionById,
  getQuickPicsQuestions,
} from "../../../../../services/ProfileServices/ProfileService";

interface Props {
  data: ProfileQuickPickType;
  selectedValue: React.Dispatch<
    React.SetStateAction<
      | {
          quickPickAnswerId: string;
          preferred: boolean;
        }
      | undefined
    >
  >;
  isEnablePreferNotToSay?: boolean;
}

const EditQA: FC<Props> = ({ data, selectedValue,isEnablePreferNotToSay }) => {
  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: {
      preferNotToSay?: boolean;
      questionId: string;
      selectedOptions: string[];
    };
  }>({});
  const [quickPicksQuestions, setQuickPicksQuestions] = useState<any[]>([]);
  const [quickPicksAnswers, setQuickPicksAnswers] = useState<any[]>([]);
  const fetchQuickPicksQuestions = async () => {
    await getQuickPicsQuestionById(data?.quickPickId).then((res) => {
      if (res && res.error) {
        console.log("Error", res.error);
      } else {
        setQuickPicksQuestions(res?.data || []);
      }
    });
  };

  useEffect(() => {
    if (selectedOptions) {
      selectedValue({
        quickPickAnswerId: selectedOptions[0]?.selectedOptions[0],
        preferred: selectedOptions[0]?.preferNotToSay || false,
      });
    }
  }, [selectedOptions]);

  const fetchQuickPicksAnswers = async () => {
    await getQuickPicsAnswers().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setQuickPicksAnswers(res.data || []);
      }
    });
  };

  useEffect(() => {
    if (data) {
      fetchQuickPicksQuestions();
      fetchQuickPicksAnswers();
    }
  }, [data]);

  const getQuickPickQuestionsAndAnswersWithQuestionType = () => {
    let questionsAndAnswersWithQuestionType: QuestionType[] = [];
    quickPicksQuestions.slice(0, 7).forEach((question, index) => {
      let options = quickPicksAnswers.filter(
        (answer) => answer.quickPickId === question.id
      );
      questionsAndAnswersWithQuestionType.push({
        question: question,
        options: options,
        isEnablePreferNotToSay: isEnablePreferNotToSay ? true : false,
        multipleSelection: false,
      });
    });

    return questionsAndAnswersWithQuestionType;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20 }}>
      <QuestionSection
        data={getQuickPickQuestionsAndAnswersWithQuestionType()}
        setSelection={setSelectedOptions}
        quickPickId={data?.quickPickId}
        defaultValue={data?.quickPickAnswerId}
      />
    </ScrollView>
  );
};

export default EditQA;
