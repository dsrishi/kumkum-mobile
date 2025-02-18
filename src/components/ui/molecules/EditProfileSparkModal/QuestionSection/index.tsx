import { FC, useEffect, useMemo, useState } from "react";
import { FlatList, Switch, Text, TouchableOpacity, View } from "react-native";
import { OptionType, QuestionType } from "../../../../../dataTypes";
import { Colors } from "../../../../../../globalStyles";
import styles from "./styles";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  data: QuestionType[];
  defaultValue?: string[];
  defaultPreferNotToSay?: boolean;
  quickPickId?: string;
  setSelection: (options: {
    [key: number]: {
      questionId: string;
      selectedOptions: string[];
      preferNotToSay: boolean;
    };
  }) => void;
  multiSelectLimit?: number;
}

const QuestionSection: FC<Props> = ({
  data,
  setSelection,
  defaultValue,
  quickPickId,
  multiSelectLimit,
  defaultPreferNotToSay,
}) => {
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

  const _multiSelectLimit = multiSelectLimit ? multiSelectLimit : 2;
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleOptionSelection = (
    questionId: string,
    questionIndex: number,
    option: string
  ) => {
    setSelectedOptions((prevSelectedOptions) => {
      const options = prevSelectedOptions[questionIndex]?.selectedOptions || [];
      if (data[questionIndex].multipleSelection) {
        if (options?.length > _multiSelectLimit - 1) {
          return {
            ...prevSelectedOptions,
            [questionIndex]: {
              questionId: questionId,
              selectedOptions: [
                ...options?.filter((_, idx) => idx !== 0),
                option,
              ],
              preferNotToSay: false,
            },
          };
        } else {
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

  useEffect(() => {
    if (data && (defaultValue || defaultPreferNotToSay) && quickPickId) {
      setSelectedOptions((prevSelectedOptions) => ({
        ...prevSelectedOptions,
        [0]: {
          questionId: quickPickId,
          selectedOptions:
            defaultValue && defaultValue?.length > 0 ? [...defaultValue] : [],
          preferNotToSay: defaultPreferNotToSay || false,
        },
      }));
    }
  }, []);

  useEffect(() => {
    if (selectedOptions[0]?.selectedOptions?.length === 0) {
      handleSwitchChange(selectedOptions[0]?.questionId, 0, true);
    }
  }, [JSON.stringify(selectedOptions)]);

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
      {item?.map((option, optionIndex) => {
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
      {isLoading ? (
        <View style={{ alignItems: "center", marginVertical: 40 }}>
          <ActivityIndicator
            animating={true}
            size={"large"}
            color={Colors.primary000}
          />
        </View>
      ) : (
        data?.map((questionItem, index) => (
          <View key={index} style={questionContainer}>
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
                  disabled={
                    selectedOptions[index]?.selectedOptions?.length > 0
                      ? false
                      : true
                  }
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
        ))
      )}
    </View>
  );
};

export default QuestionSection;
