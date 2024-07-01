import { FC, useEffect, useState } from "react";
import { FlatList, Switch, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { QuestionType } from "../../../../dataTypes";
import styles from "./styles";

interface Props {
  data: QuestionType[];
  setSelection: (options: {
    [key: number]: { selectedOptions: string[]; preferNotToSay: boolean };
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
    [key: number]: { selectedOptions: string[]; preferNotToSay: boolean };
  }>({});

  const handleOptionSelection = (questionIndex: number, option: string) => {
    setSelectedOptions((prevSelectedOptions) => {
      const options = prevSelectedOptions[questionIndex]?.selectedOptions || [];
      if (data[questionIndex].multipleSelection) {
        if (options.includes(option)) {
          return {
            ...prevSelectedOptions,
            [questionIndex]: {
              selectedOptions: options.filter((opt) => opt !== option),
              preferNotToSay: false,
            },
          };
        } else {
          return {
            ...prevSelectedOptions,
            [questionIndex]: {
              selectedOptions: [...options, option],
              preferNotToSay: false,
            },
          };
        }
      } else {
        return {
          ...prevSelectedOptions,
          [questionIndex]: {
            selectedOptions: [option],
            preferNotToSay: false,
          },
        };
      }
    });
  };

  const handleSwitchChange = (questionIndex: number, value: boolean) => {
    setSelectedOptions((prevSelectedOptions) => ({
      ...prevSelectedOptions,
      [questionIndex]: {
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

  const chunkArray = (array: string[], size: number) => {
    const chunkedArray = [];
    for (let i = 0; i < array.length; i += size) {
      chunkedArray.push(array.slice(i, i + size));
    }
    return chunkedArray;
  };

  const renderOptionRow = (
    { item, index }: { item: string[]; index: number },
    questionIndex: number
  ) => (
    <View key={index} style={optionsWrapper}>
      {item.map((option, optionIndex) => {
        const isSelected =
          selectedOptions[questionIndex]?.selectedOptions.includes(option);
        return (
          <TouchableOpacity
            key={optionIndex}
            onPress={() => handleOptionSelection(questionIndex, option)}
            style={[optionContainer, isSelected && selectedOptionContainer]}
          >
            <Text style={[optionText, isSelected && selectedOptionText]}>
              {option}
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
          <Text style={questionText}>{questionItem.question}</Text>
          <FlatList
            data={chunkArray(questionItem.options, 2)}
            scrollEnabled={false}
            renderItem={(item) => renderOptionRow(item, index)}
            keyExtractor={(item, index) => `${index}-${index}`}
          />
          {questionItem.isEnablePreferNotToSay && (
            <View style={toggleWrapper}>
              <Text style={toggleText}>Prefer not to say</Text>
              <Switch
                value={selectedOptions[index]?.preferNotToSay || false}
                onValueChange={(value) => handleSwitchChange(index, value)}
                thumbColor={Colors.secondary100}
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
