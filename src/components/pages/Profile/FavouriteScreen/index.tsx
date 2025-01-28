import {
  ActivityIndicator,
  Alert,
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
import { FC, useCallback, useEffect, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import QuestionSection from "../../../ui/molecules/QuestionSection";
import { QuestionType, Screens } from "../../../../dataTypes";
import {
  addQuickPicksAndFavorites,
  alreadyAddedQuickPicks,
  getQuickPicsAnswers,
  getQuickPicsQuestions,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";

const FavouriteScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.FavouriteScreen>["navigation"]
    >();

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      e.preventDefault(); // Prevent the default behavior
    });

    return unsubscribe;
  }, [navigation]);

  const route =
    useRoute<CreateProfileScreenProps<ScreenNames.FavouriteScreen>["route"]>();

  const [getfavoritesData, setFavoritesData] = useState<QuestionType[]>([]);
  const params = route.params as { favoritesData?: QuestionType[] } | undefined;
  const favoritesData = params?.favoritesData;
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

  useEffect(() => {
    fetchQuickPicksQuestions();
    fetchQuickPicksAnswers();
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log("favoritesDataTag:", favoritesData);
      if (!favoritesData || favoritesData.length === 0) {
        setFavoritesData(getFavoriteQuestionsAndAnswersWithQuestionType());
      } else {
        setFavoritesData(favoritesData);
      }
    }, [favoritesData, quickPicksQuestions, quickPicksAnswers])
  );

  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: {
      questionId: string;
      selectedOptions: string[];
      preferNotToSay: boolean;
    };
  }>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigateToShareDetailsScreen = async () => {
    // navigation.navigate(ScreenNames.ConfirmBioScreen);
    await updateSignUp(Screens.BioShareDetailsScreen);
    navigation.navigate(ScreenNames.BioShareDetailsScreen);
  };

  const alreadyExist = async (quickPickId: string, value: number) => {
    const data = await alreadyAddedQuickPicks(quickPickId);
    if (data.error) {
      return 0;
    } else {
      if (data?.data?.quickPickId === quickPickId) {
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
    if (selectedOption.quickPickId === "71545a88-8877-465f-82fa-52cf36e12dcf") {
      return await alreadyExist("71545a88-8877-465f-82fa-52cf36e12dcf", 3);
    } else if (
      selectedOption.quickPickId === "773127a2-5c8a-411b-ba5e-8223113e4b2a"
    ) {
      return await alreadyExist("773127a2-5c8a-411b-ba5e-8223113e4b2a", 3);
    } else if (
      selectedOption.quickPickId === "8e0fd0aa-1994-4486-ad25-1012f591e950"
    ) {
      return await alreadyExist("8e0fd0aa-1994-4486-ad25-1012f591e950", 3);
    } else if (
      selectedOption.quickPickId === "b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7"
    ) {
      return await alreadyExist("b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7", 3);
    } else if (
      selectedOption.quickPickId === "286cff21-0c2f-4a05-bf01-1eaac5f149bf"
    ) {
      return await alreadyExist("286cff21-0c2f-4a05-bf01-1eaac5f149bf", 2);
    } else if (
      selectedOption.quickPickId === "aee59931-1291-4043-a9aa-16bbd3d35d20"
    ) {
      return await alreadyExist("aee59931-1291-4043-a9aa-16bbd3d35d20", 2);
    } else {
      return 0;
    }
  };

  const uniqueQuickPickIds: string[] = [];

  const onPressNext = async () => {
    setIsLoading(true);
    const selectedOptionsArray = Object.keys(selectedOptions).flatMap((key) => {
      const quickPickId = selectedOptions[key].questionId;
      const list = selectedOptions[key].selectedOptions.map((answerId) => ({
        quickPickId: quickPickId,
        quickPickAnswerId: answerId,
        preferred: selectedOptions[key].preferNotToSay,
      }));

      const withoutSelectedOptionList =
        selectedOptions[key].selectedOptions.length === 0
          ? [
              {
                quickPickId: quickPickId,
                quickPickAnswerId: "",
                preferred: selectedOptions[key].preferNotToSay,
              },
            ]
          : [];

      return [...list, ...withoutSelectedOptionList];
    });
    // const selectedOptionsArray = Object.keys(selectedOptions).map((key) => {
    //   return {
    //     quickPickId: selectedOptions[key].questionId,
    //     quickPickAnswerId: selectedOptions[key].selectedOptions[0],
    //     preferred: selectedOptions[key].preferNotToSay,
    //   };
    // });

    const questionIds = [
      "71545a88-8877-465f-82fa-52cf36e12dcf",
      "773127a2-5c8a-411b-ba5e-8223113e4b2a",
      "8e0fd0aa-1994-4486-ad25-1012f591e950",
      "b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7",
      "286cff21-0c2f-4a05-bf01-1eaac5f149bf",
      "aee59931-1291-4043-a9aa-16bbd3d35d20",
    ];

    const allIncluded = questionIds.every((item) =>
      selectedOptionsArray?.map((x) => x.quickPickId).includes(item)
    );

    if (allIncluded) {
      for (const selectedOption of selectedOptionsArray) {
        try {
          const res = await addQuickPicksAndFavorites(
            selectedOption.quickPickId,
            selectedOption.quickPickAnswerId,
            selectedOption.preferred
          );

          if (res.error) {
            setIsLoading(false);
            console.log("Error", res.error);
          } else {
            // Check if the quickPickId is unique before updating profile percentage
            if (!uniqueQuickPickIds.includes(selectedOption.quickPickId)) {
              uniqueQuickPickIds.push(selectedOption.quickPickId);

              // Calculate the value for updating profile percentage
              const value: number =
                await updateProfilePercentageByQuestion(selectedOption);

              // Await the profile percentage update to ensure sequential execution
              await updateProfilePercentage(value);
            }
          }
        } catch (error) {
          setIsLoading(false);
          console.error("Error during processing:", error);
        }
      }
      navigateToShareDetailsScreen();
    } else {
      Alert.alert(
        "Anser all questions",
        "Please select an option for all questions",
        [{ text: "Okay", style: "cancel", onPress: () => {} }]
      );
    }
    setIsLoading(false);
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
          {/* <TouchableOpacity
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
          </TouchableOpacity> */}
        </View>
        <View style={headingWrapper}>
          <View style={{ flexDirection: "row" }}>
            <Text style={{ paddingTop: 10 }}>⏰</Text>
            <Text style={heading}>
              Almost there! Share your favorite things.
            </Text>
          </View>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text>📋</Text>
            <Text style={subHeading}>
              Feel free to choose your best option.
            </Text>
          </View>
        </View>
        <View style={{ flex: 8 }}>
          {getfavoritesData?.length <= 0 ? (
            <ActivityIndicator
              style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
              size="large"
              color={Colors.primary1000}
            />
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={{ paddingBottom: 60 }}>
                <QuestionSection
                  data={getfavoritesData}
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

export default FavouriteScreen;
