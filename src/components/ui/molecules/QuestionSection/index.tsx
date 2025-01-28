import { FC, useEffect, useState } from "react";
import { FlatList, Switch, Text, TouchableOpacity, View } from "react-native";
import { OptionType, QuestionType } from "../../../../dataTypes";

import { Colors } from "../../../../../globalStyles";
import styles from "./styles";

interface Props {
  data: QuestionType[];
  setSelection: (options: {
    [key: number]: {
      questionId: string;
      selectedOptions: string[];
      preferNotToSay: boolean;
    };
  }) => void;
}

const QuestionSection: FC<Props> = ({ data, setSelection }) => {
  const {
    container,
    questionText,
    optionsWrapper,
    optionText,
    optionContainer,
    questionContainer,
    selectedOptionContainer,
    selectedOptionText,
    toggleWrapper,
    toggleText,
    toggleView,
  } = styles();
  const [selectedOptions, setSelectedOptions] = useState<{
    [key: number]: {
      questionId: string;
      selectedOptions: string[];
      preferNotToSay: boolean;
    };
  }>({});

  const handleOptionSelection = (
    questionId: string,
    questionIndex: number,
    option: string
  ) => {
    setSelectedOptions((prevSelectedOptions) => {
      const options = prevSelectedOptions[questionIndex]?.selectedOptions || [];
      if (data[questionIndex].multipleSelection) {
        if (options.includes(option)) {
          return {
            ...prevSelectedOptions,
            [questionIndex]: {
              questionId: questionId,
              selectedOptions: options.filter((opt) => opt !== option),
              preferNotToSay: false,
            },
          };
        } else {
          return {
            ...prevSelectedOptions,
            [questionIndex]: {
              questionId: questionId,
              selectedOptions: [...options, option],
              preferNotToSay: false,
            },
          };
        }
      } else {
        return {
          ...prevSelectedOptions,
          [questionIndex]: {
            questionId: questionId,
            selectedOptions: [option],
            preferNotToSay: false,
          },
        };
      }
    });
  };

  const handleSwitchChange = (
    questionId: string,
    questionIndex: number,
    value: boolean
  ) => {
    setSelectedOptions((prevSelectedOptions) => ({
      ...prevSelectedOptions,
      [questionIndex]: {
        questionId: questionId,
        selectedOptions: value
          ? []
          : prevSelectedOptions[questionIndex]?.selectedOptions || [],
        preferNotToSay: value,
      },
    }));
  };

  useEffect(() => {
    setSelection(selectedOptions);
  }, [selectedOptions, setSelection]);

  const chunkArray = (array: OptionType[], size: number) => {
    const chunkedArray = [];
    for (let i = 0; i < array.length; i += size) {
      chunkedArray.push(array.slice(i, i + size));
    }
    return chunkedArray;
  };

  const renderOptionRow = (
    { item, index }: { item: OptionType[]; index: number },
    questionIndex: number,
    questionId: string
  ) => (
    <View key={index} style={optionsWrapper}>
      {item.map((option, optionIndex) => {
        const isSelected = selectedOptions[
          questionIndex
        ]?.selectedOptions.includes(option.id);
        return (
          <TouchableOpacity
            key={optionIndex}
            onPress={() =>
              handleOptionSelection(questionId, questionIndex, option.id)
            }
            style={[optionContainer, isSelected && selectedOptionContainer]}
          >
            <Text style={[optionText, isSelected && selectedOptionText]}>
              {option.answer}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <View style={container}>
      {data.map((questionItem, index) => (
        <View key={index} style={questionContainer}>
          <Text style={questionText}>
            {questionItem.question.question ===
            "What cause are You passionate About?"
              ? "What cause is You passionate About?"
              : questionItem.question.question}
          </Text>
          <FlatList
            data={chunkArray(questionItem.options, 2)}
            scrollEnabled={false}
            renderItem={(item) =>
              renderOptionRow(item, index, questionItem.question.id)
            }
            keyExtractor={(item, index) => `${index}-${index}`}
          />
          {questionItem.isEnablePreferNotToSay && (
            <View style={toggleWrapper}>
              <Text style={toggleText}>Prefer not to say</Text>
              <Switch
                value={selectedOptions[index]?.preferNotToSay || false}
                onValueChange={(value) =>
                  handleSwitchChange(questionItem.question.id, index, value)
                }
                thumbColor={"#575757"}
                trackColor={
                  selectedOptions[index]?.preferNotToSay
                    ? { false: Colors.primary600, true: Colors.primary300 }
                    : { false: Colors.primary600, true: Colors.primary300 }
                }
                style={toggleView}
              />
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

export default QuestionSection;
