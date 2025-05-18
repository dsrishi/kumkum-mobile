import React, { FC, useEffect, useState } from "react";

import { ScrollView } from "react-native";
import QuestionSection from "../QuestionSection";
import { QuestionType } from "../../../../../dataTypes";
import { Question } from "../../../../../types/QuickPicks";

interface Props {
  data: Question;
  isEnablePreferNotToSay?: boolean;
  isMultipleSelection?: boolean;
  multiSelectLimit?: number;
  selectedValue: (value: {
    quickPickAnswerIds: string[];
    preferred: boolean;
  }) => void;
}

const EditQA: FC<Props> = ({
  data,
  selectedValue,
  isEnablePreferNotToSay,
  isMultipleSelection,
  multiSelectLimit,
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
 

  useEffect(() => {
    if (selectedOptions) {
      selectedValue({
        quickPickAnswerIds: selectedOptions[0]?.selectedOptions,
        preferred: selectedOptions[0]?.preferNotToSay || false,
      });
    }
  }, [selectedOptions]);

  const getQuickPickQuestionsAndAnswersWithQuestionType = () => {
    let questionsAndAnswersWithQuestionType: QuestionType[] = [];
    // data?.options?.slice(0, 7).forEach((option, index) => {
    //   let options = data?.answers?.filter(
    //     (answer) => answer.quickPickAnswerId === option.id
    //   );
      
    // });
    questionsAndAnswersWithQuestionType.push({
      question: {
        id: data.id,
        question: data.question,
      },
      options: data?.options?.map((option) => ({
        quickPickId: data.id,
        id: option.id,
        answer: option.answer?.toString(),
      })),
      isEnablePreferNotToSay: isEnablePreferNotToSay ? true : false,
      multipleSelection: isMultipleSelection ? true : false,
    });
    return questionsAndAnswersWithQuestionType;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 10 }}>
      <QuestionSection
        data={getQuickPickQuestionsAndAnswersWithQuestionType()}
        setSelection={setSelectedOptions}
        quickPickId={data?.id}
        defaultValue={
          isMultipleSelection
            ? data?.answers?.map((ans) => ans?.quickPickAnswerId)
            : [data?.answers![0]?.quickPickAnswerId]
        }
        defaultPreferNotToSay={data?.answers![0]?.preferred ? data?.answers![0]?.preferred : false}
        multiSelectLimit={_multiSelectLimit}
      />
    </ScrollView>
  );
};

export default EditQA;
