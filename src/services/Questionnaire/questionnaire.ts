import { supabase } from "../../api/Supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Answer, Question } from "../../types/QuickPicks";

export const getQuestionsAndAnswers = async (): Promise<Question[]> => {
  try {
    const getUserToken = await AsyncStorage.getItem("user_token");
    // Fetch all questions from the "quick_picks" table
    const { data: questions, error: questionsError } = await supabase
      .from("quick_picks")
      .select("id, question");

    if (questionsError) {
      throw new Error(`Error fetching questions: ${questionsError.message}`);
    }

    // Fetch all selectable answers from the "quick_pick_answers" table
    const { data: answers, error: answersError } = await supabase
      .from("quick_pick_answers")
      .select("id, answer, quickPickId");

    if (answersError) {
      throw new Error(`Error fetching answers: ${answersError.message}`);
    }

    // Fetch user-selected answers from the "profile_quick_picks" table
    const { data: userAnswers, error: userAnswersError } = await supabase
      .from("profile_quick_picks")
      .select("id, quickPickAnswerId,preferred,quick_pick_answers(id,answer)")
      .eq("profileId", getUserToken);

    if (userAnswersError) {
      throw new Error(
        `Error fetching user answers: ${userAnswersError.message}`
      );
    }

    // Map questions to the desired format
    const result = questions.map((question) => {
      const options = answers
        .filter((answer) => answer.quickPickId === question.id)
        .map((option) => ({ id: option.id, answer: option.answer }));

      const selectedAnswers = userAnswers
        .filter((userAnswer) =>
          options.some((option) => option.id === userAnswer.quickPickAnswerId)
        )
        .map((userAnswer) => ({
          id: userAnswer.id,
          quickPickAnswerId: userAnswer.quickPickAnswerId,
          preferred: userAnswer.preferred,
          answer: userAnswer?.quick_pick_answers,
        }));

      return {
        id: question.id,
        question: question.question,
        options,
        answers: selectedAnswers as unknown as Answer[],
      };
    });

    return result;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getQuestionsAndAnswersById = async (id: string): Promise<Question | null> => {
  try {
    const getUserToken = await AsyncStorage.getItem("user_token");

    // Fetch the question by ID from the "quick_picks" table
    const { data: question, error: questionError } = await supabase
      .from("quick_picks")
      .select("id, question")
      .eq("id", id)
      .single();

    if (questionError) {
      throw new Error(`Error fetching question: ${questionError.message}`);
    }

    // Fetch all selectable answers for the question from the "quick_pick_answers" table
    const { data: answers, error: answersError } = await supabase
      .from("quick_pick_answers")
      .select("id, answer, quickPickId")
      .eq("quickPickId", id);

    if (answersError) {
      throw new Error(`Error fetching answers: ${answersError.message}`);
    }

    // Fetch user-selected answers for the question from the "profile_quick_picks" table
    const { data: userAnswers, error: userAnswersError } = await supabase
      .from("profile_quick_picks")
      .select("id, quickPickAnswerId,preferred,quick_pick_answers(id,answer)")
      .eq("profileId", getUserToken)
      .eq("quick_pick_answers.quickPickId", id);

    if (userAnswersError) {
      throw new Error(
        `Error fetching user answers: ${userAnswersError.message}`
      );
    }

    // Map the question to the desired format
    const options = answers.map((option) => ({
      id: option.id,
      answer: option.answer,
    }));

    const selectedAnswers = userAnswers
      .filter((userAnswer) =>
        options.some((option) => option.id === userAnswer.quickPickAnswerId)
      )
      .map((userAnswer) => ({
        id: userAnswer.id,
        quickPickAnswerId: userAnswer.quickPickAnswerId,
        preferred: userAnswer.preferred,
        answer: userAnswer?.quick_pick_answers,
      }));

    return {
      id: question.id,
      question: question.question,
      options,
      answers: selectedAnswers as unknown as Answer[],
    };
  } catch (error) {
    console.error(error);
    return null;
  }
};
