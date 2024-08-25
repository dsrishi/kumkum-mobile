import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { QuestionType, QuickPickSelectionType } from "../../../../dataTypes";
import {
  addQuickPicksAndFavorites,
  getQuickPicsAnswers,
  getQuickPicsQuestions,
} from "../../../../services/ProfileServices/ProfileService";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import QuestionSection from "../../../ui/molecules/QuestionSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const QuickPicksScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.QuickPicksScreen>["navigation"]
    >();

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
        setQuickPicksQuestions(res.data || []);
      }
    });
  };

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

  const navigateToFavouritesScreen = () => {
    navigation.navigate(ScreenNames.FavouriteScreen, {
      favoritesData: getFavoriteQuestionsAndAnswersWithQuestionType(),
    });
  };

  const onPressNext = () => {
    const selectedOptionsArray = Object.keys(selectedOptions).map((key) => {
      return {
        quickPickId: selectedOptions[key].questionId,
        quickPickAnswerId: selectedOptions[key].selectedOptions[0],
        preferred: false,
      };
    });

    selectedOptionsArray.map((selectedOption) => {
      addQuickPicksAndFavorites(
        selectedOption.quickPickId,
        selectedOption.quickPickAnswerId,
        selectedOption.preferred
      ).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          console.log("Success", res.data);
        }
      });
    });

    navigateToFavouritesScreen();
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    navigationText,
    iconView,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
          <ProfileProgressBarSection progress={2} />
          <TouchableOpacity
            style={navigationWrapper}
            onPress={() => navigation.goBack()}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Just a few more quick picks!</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text>🕵️‍♀️</Text>
            <Text style={subHeading}>
              Remember, the more you share, the better your matches!
            </Text>
          </View>
        </View>
        <View style={{ flex: 6 }}>
          {getQuickPickQuestionsAndAnswersWithQuestionType().length <= 0 ? (
            <ActivityIndicator
              style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
              size="large"
              color={Colors.primary1000}
            />
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ marginTop: 40 }}
            >
              <View style={{ paddingBottom: 60 }}>
                <QuestionSection
                  data={getQuickPickQuestionsAndAnswersWithQuestionType()}
                  setSelection={setSelectedOptions}
                />
              </View>
              <View
                style={{
                  bottom: 0,
                  position: "absolute",
                  width: "100%",
                  alignSelf: "center",
                }}
              >
                <View>
                  <DButton title="Next" onPress={onPressNext} isPrimary />
                </View>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </View>
  );
};

export default QuickPicksScreen;
