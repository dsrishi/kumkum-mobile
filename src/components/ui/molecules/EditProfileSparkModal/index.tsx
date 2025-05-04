import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useState } from "react";
import styles from "./styles";
import { useToast } from "react-native-toast-notifications";
import EditQA from "./components/EditQA";
import {
  addOrUpdateQuickPicksAndFavorites,
  addOrUpdateQuickPicksAndFavoritesMultiple,
  alreadyAddedQuickPicks,
  updateProfilePercentageValue,
} from "../../../../services/ProfileServices/ProfileService";
import { useGlobalContext } from "../../../../context/globalStore";
import { Question, QuickPickQuestionID } from "../../../../types/QuickPicks";
import { getQuestionsAndAnswersById } from "../../../../services/Questionnaire/questionnaire";
import { profilePercentage } from "../../../../utils/profilePercentage";

interface Props {
  title: string;
  visible: boolean;
  isAdd?: boolean;
  hideModal: () => void;
  quetion: Question;
  isEnablePreferNotToSay?: boolean;
  isMultipleSelection?: boolean;
}

const EditProfileSparkModal: FC<Props> = ({
  title,
  visible,
  hideModal,
  isAdd,
  isEnablePreferNotToSay,
  isMultipleSelection,
  quetion,
}) => {
  const _isMultipleSelection = isMultipleSelection
    ? isMultipleSelection
    : false;
  const { modalContainer, headingText, cancel } = styles();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {
    setQutionsAndAnswers,
    qutionsAndAnswers,
    setProfileData,
    profileData,
  } = useGlobalContext();

  const toast = useToast();

  const [selectedValue, setSelectedValue] = useState<{
    quickPickAnswerIds: string[];
    preferred: boolean;
  }>();

  const alreadyExist = async (quickPickId: string, value: number) => {
    const data = await alreadyAddedQuickPicks(quickPickId);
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

  const updateProfilePercentageByQuestion = async (
    qId: string
  ): Promise<number> => {
    if (qId === QuickPickQuestionID.WEEKEND_ACTIVITY) {
      return await alreadyExist(QuickPickQuestionID.WEEKEND_ACTIVITY, 3);
    } else if (qId === QuickPickQuestionID.RELAXATION_METHOD) {
      return await alreadyExist(QuickPickQuestionID.RELAXATION_METHOD, 3);
    } else if (qId === QuickPickQuestionID.OUTDOOR_ACTIVITY) {
      return await alreadyExist(QuickPickQuestionID.OUTDOOR_ACTIVITY, 3);
    } else if (qId === QuickPickQuestionID.MOVIE_GENRE) {
      return await alreadyExist(QuickPickQuestionID.MOVIE_GENRE, 3);
    } else if (qId === QuickPickQuestionID.CUISINE) {
      return await alreadyExist(QuickPickQuestionID.CUISINE, 2);
    } else if (qId === QuickPickQuestionID.PASSIONATE_CAUSE) {
      return await alreadyExist(QuickPickQuestionID.PASSIONATE_CAUSE, 2);
    } else {
      return 0;
    }
  };

  const handleUpdate = async () => {
    try {
      setIsLoading(true);
      if (_isMultipleSelection) {
        await addOrUpdateQuickPicksAndFavoritesMultiple(
          quetion?.id!,
          selectedValue?.quickPickAnswerIds!,
          selectedValue?.preferred!
        )
          .then(async (res) => {
            if (res?.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });
              const updatedQuestion = await getQuestionsAndAnswersById(
                quetion?.id!
              );
              if (updatedQuestion) {
                setQutionsAndAnswers(
                  qutionsAndAnswers?.map((item) =>
                    item.id === quetion?.id ? updatedQuestion : item
                  )
                );
              }

              const percentage = await profilePercentage();
              setProfileData({
                ...profileData!,
                profilePercentage: percentage!,
              });

              hideModal();
            } else {
              toast.show("Something went wrong!", {
                type: "danger",
              });
            }
          })
          .catch((err) => {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        await addOrUpdateQuickPicksAndFavorites(
          quetion?.id!,
          selectedValue?.quickPickAnswerIds[0]!,
          selectedValue?.preferred!
        )
          .then(async (res) => {
            if (res.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });

              const updatedQuestion = await getQuestionsAndAnswersById(
                quetion?.id!
              );
              if (updatedQuestion) {
                setQutionsAndAnswers(
                  qutionsAndAnswers?.map((item) =>
                    item.id === quetion?.id ? updatedQuestion : item
                  )
                );
              }

              hideModal();

              selectedValue?.quickPickAnswerIds?.some((id) =>
                quetion?.answers
                  ?.map((ans) => ans?.quickPickAnswerId)
                  ?.includes(id)
              );

              const percentage = await profilePercentage();
              setProfileData({
                ...profileData!,
                profilePercentage: percentage!,
              });

            } else {
              toast.show("Something went wrong!", {
                type: "danger",
              });
            }
          })
          .catch((err) => {
            toast.show("Something went wrong!", {
              type: "danger",
            });
          })
          .finally(() => {
            setIsLoading(false);
          });
      }
    } catch (e) {
      console.log("Error", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={() => {
          hideModal();
        }}
        contentContainerStyle={modalContainer}
      >
        <View>
          {title && (
            <Text style={headingText}>
              {isAdd ? "" : "Edit"} {title}
            </Text>
          )}
        </View>
        <View style={{ paddingTop: 10 }}>
          <EditQA
            data={quetion}
            selectedValue={setSelectedValue}
            isEnablePreferNotToSay={isEnablePreferNotToSay}
            isMultipleSelection={isMultipleSelection ? true : false}
          />
        </View>
        <View
          style={{ paddingHorizontal: 10, paddingTop: 0, paddingBottom: 12 }}
        >
          <DButton
            title={"Save & Go back"}
            onPress={() => {
              handleUpdate();
            }}
            isLoading={isLoading}
            isDisabled={isLoading}
            isPrimary
          />
          <Text
            style={cancel}
            onPress={() => {
              hideModal();
            }}
          >
            Discard changes & Go back
          </Text>
        </View>
      </Modal>
    </Portal>
  );
};

export default EditProfileSparkModal;
