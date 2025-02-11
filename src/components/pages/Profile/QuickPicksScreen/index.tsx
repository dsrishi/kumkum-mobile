import {
  ActivityIndicator,
  BackHandler,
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
import {
  QuestionType,
  QuickPickSelectionType,
  Screens,
} from "../../../../dataTypes";
import {
  addOrUpdateQuickPicksAndFavorites,
  addQuickPicksAndFavorites,
  alreadyAddedQuickPicks,
  getQuickPicsAnswers,
  getQuickPicsQuestions,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import QuestionSection from "../../../ui/molecules/QuestionSection";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../../context/globalStore";
import { Alert } from "react-native";
import { profilePercentage } from "../../../../utils/profilePercentage";

const QuickPicksScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.QuickPicksScreen>["navigation"]
    >();

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener("beforeRemove", (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);
  useEffect(() => {
    const backAction = () => {
      console.log("Back Action");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: {
      questionId: string;
      selectedOptions: string[];
      preferNotToSay: boolean;
    };
  }>({});
  const [quickPicksQuestions, setQuickPicksQuestions] = useState<any[]>([]);
  const [quickPicksAnswers, setQuickPicksAnswers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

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

  const navigateToFavouritesScreen = async () => {
    await updateSignUp(Screens.FavouriteScreen);
    navigation.navigate(ScreenNames.FavouriteScreen, {
      favoritesData: getFavoriteQuestionsAndAnswersWithQuestionType(),
    });
  };

  const alreadyExist = async (quickPickId: string, value: number) => {
    const data = await alreadyAddedQuickPicks(quickPickId);
    console.log("Data", data, quickPickId);
    if (data.error) {
      return 0;
    } else {
      if (data?.data![0]?.quickPickId === quickPickId) {
        return 0;
      } else {
        return value;
      }
    }
  };

  //update profile percentage for each question
  const updateProfilePercentageByQuestion = async (
    selectedOption: any
  ): Promise<number> => {
    if (selectedOption.quickPickId === "3d2bff22-e5f3-4129-9c53-c21070811a22") {
      return await alreadyExist("3d2bff22-e5f3-4129-9c53-c21070811a22", 4);
    } else if (
      selectedOption.quickPickId === "03977c9f-f351-4407-9bba-905fd4cbd14b"
    ) {
      return await alreadyExist("03977c9f-f351-4407-9bba-905fd4cbd14b", 3);
    } else if (
      selectedOption.quickPickId === "1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41"
    ) {
      return await alreadyExist("1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41", 3);
    } else if (
      selectedOption.quickPickId === "2393f869-824f-4d39-b88c-922c058a313f"
    ) {
      return await alreadyExist("2393f869-824f-4d39-b88c-922c058a313f", 3);
    } else if (
      selectedOption.quickPickId === "660d34f8-31f0-4a3c-bc88-78534d5820e6"
    ) {
      return await alreadyExist("660d34f8-31f0-4a3c-bc88-78534d5820e6", 3);
    } else if (
      selectedOption.quickPickId === "cc6d19e8-a936-41f4-a93e-041aabc563f7"
    ) {
      return await alreadyExist("cc6d19e8-a936-41f4-a93e-041aabc563f7", 2);
    } else if (
      selectedOption.quickPickId === "aea93db5-9c63-4f43-b5ae-7a11425edb68"
    ) {
      return await alreadyExist("aea93db5-9c63-4f43-b5ae-7a11425edb68", 2);
    } else {
      return 0;
    }
  };

  const onPressNext = async () => {
    setIsLoading(true);
    const selectedOptionsArray = Object.keys(selectedOptions).map((key) => {
      return {
        quickPickId: selectedOptions[key].questionId,
        quickPickAnswerId: selectedOptions[key].selectedOptions[0],
        preferred: selectedOptions[key].preferNotToSay,
      };
    });
    if (selectedOptionsArray?.length === 7) {
      for (const selectedOption of selectedOptionsArray) {
        try {
          const value: number =
            await updateProfilePercentageByQuestion(selectedOption);
          // await updateProfilePercentage(value);
          const res = await addOrUpdateQuickPicksAndFavorites(
            selectedOption.quickPickId,
            selectedOption.quickPickAnswerId,
            selectedOption.preferred
          );

          if (res.error) {
            setIsLoading(false);
            console.log("Error", res.error);
          } else {
            setSkipStep(false);
          }
        } catch (error) {
          setIsLoading(false);
          console.error("Error during processing:", error);
        }
      }

      setIsLoading(false);
      await navigateToFavouritesScreen();
    } else {
      Alert.alert(
        "Anser all questions",
        "Please select an option for all questions",
        [{ text: "Okay", style: "cancel", onPress: () => {} }]
      );
    }
    setIsLoading(false);
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 4);
    }
    await updateSignUp(Screens.SelectHeightScreen);
    navigation.goBack();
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
        {/* <View style={{ flex: 1 }}>
          <ProfileProgressBarSection progress={2} />
          <TouchableOpacity
            style={navigationWrapper}
            onPress={goBack}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>
        </View> */}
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
          {getQuickPickQuestionsAndAnswersWithQuestionType()?.length <= 0 ? (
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
                  <DButton
                    title="Next"
                    onPress={onPressNext}
                    isPrimary
                    isLoading={isLoading}
                    isDisabled={isLoading}
                  />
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
