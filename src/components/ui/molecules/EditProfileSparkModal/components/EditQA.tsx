import React, { FC, useEffect, useState } from "react";

import { ScrollView, Text, View } from "react-native";
import QuestionSection from "../QuestionSection";
import { ProfileQuickPickType, QuestionType } from "../../../../../dataTypes";
import {
  getQuickPicsAnswers,
  getQuickPicsQuestionById,
} from "../../../../../services/ProfileServices/ProfileService";

interface Props {
  data: ProfileQuickPickType[];
  selectedValue: React.Dispatch<
    React.SetStateAction<
      | {
          quickPickAnswerIds: string[];
          preferred: boolean;
        }
      | undefined
    >
  >;
  isEnablePreferNotToSay?: boolean;
  isMultipleSelection?: boolean;
  multiSelectLimit?: number;
  questionId: string;
}

const EditQA: FC<Props> = ({
  data,
  selectedValue,
  isEnablePreferNotToSay,
  isMultipleSelection,
  multiSelectLimit,
  questionId,
}) => {
  const _multiSelectLimit = multiSelectLimit ? multiSelectLimit : 7;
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
    await getQuickPicsQuestionById(
      data[0]?.quickPickId ? data[0]?.quickPickId : questionId
    ).then((res) => {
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
        quickPickAnswerIds: selectedOptions[0]?.selectedOptions,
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
        multipleSelection: isMultipleSelection ? true : false,
      });
    });
    return questionsAndAnswersWithQuestionType;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10 }}>
      <QuestionSection
        data={getQuickPickQuestionsAndAnswersWithQuestionType()}
        setSelection={setSelectedOptions}
        quickPickId={data[0]?.quickPickId ? data[0]?.quickPickId : questionId}
        defaultValue={
          isMultipleSelection
            ? data?.map((ans) => ans?.quickPickAnswerId)
            : [data[0]?.quickPickAnswerId]
        }
        defaultPreferNotToSay={data[0]?.preferred ? data[0]?.preferred : false}
        multiSelectLimit={_multiSelectLimit}
      />
    </ScrollView>
  );
};

export default EditQA;
