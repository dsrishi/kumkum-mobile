import { ActivityIndicator, Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useEffect, useMemo, useState } from "react";
import styles from "./styles";
import { ProfileQuickPickType } from "../../../../dataTypes";
import { useToast } from "react-native-toast-notifications";
import EditQA from "./components/EditQA";
import {
  addOrUpdateQuickPicksAndFavorites,
  addOrUpdateQuickPicksAndFavoritesMultiple,
  alreadyAddedQuickPicks,
  updateProfilePercentageValue,
} from "../../../../services/ProfileServices/ProfileService";
import { Colors } from "../../../../../globalStyles";
import { updateProfilePercentageOnEdit } from "../../../../helpers/Utils/Utils";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  title: string;
  visible: boolean;
  isAdd?: boolean;
  hideModal: () => void;
  profileData: ProfileQuickPickType[];
  setUpdateCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  isEnablePreferNotToSay?: boolean;
  isMultipleSelection?: boolean;
  mainIsLoading: boolean;
  setIsProfileUpdated: (isUpdated: boolean) => void;
  questionId: string;
}

const EditProfileSparkModal: FC<Props> = ({
  title,
  visible,
  hideModal,
  profileData,
  setUpdateCompleted,
  isAdd,
  isEnablePreferNotToSay,
  isMultipleSelection,
  mainIsLoading,
  setIsProfileUpdated,
  questionId,
}) => {
  const _isMultipleSelection = isMultipleSelection
    ? isMultipleSelection
    : false;
  const { modalContainer, headingText, cancel } = styles();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { handleFetchUserData } = useGlobalContext();

  const toast = useToast();
  // useMemo(() => {
  //   setBio(profileData?.bio);
  // }, [profileData]);

  const resetFields = () => {
    // setBio(profileData?.bio);
  };

  const [selectedValue, setSelectedValue] = useState<{
    quickPickAnswerIds: string[];
    preferred: boolean;
  }>();

  const questionPercentage = (title: string) => {
    if (title === "the type of relationship looking for") {
      return 4;
    } else if (title === "Drink Habit") {
      return 2;
    } else if (title === "Smoke Habit") {
      return 2;
    } else if (title === "Favorite cuisines?") {
      return 2;
    } else if (title === "most passionate about?") {
      return 2;
    } else {
      return 3;
    }
  };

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
    if (qId === "71545a88-8877-465f-82fa-52cf36e12dcf") {
      return await alreadyExist("71545a88-8877-465f-82fa-52cf36e12dcf", 3);
    } else if (qId === "773127a2-5c8a-411b-ba5e-8223113e4b2a") {
      return await alreadyExist("773127a2-5c8a-411b-ba5e-8223113e4b2a", 3);
    } else if (qId === "8e0fd0aa-1994-4486-ad25-1012f591e950") {
      return await alreadyExist("8e0fd0aa-1994-4486-ad25-1012f591e950", 3);
    } else if (qId === "b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7") {
      return await alreadyExist("b5c7a7b6-5ea1-4dd2-835d-df729acfd5f7", 3);
    } else if (qId === "286cff21-0c2f-4a05-bf01-1eaac5f149bf") {
      return await alreadyExist("286cff21-0c2f-4a05-bf01-1eaac5f149bf", 2);
    } else if (qId === "aee59931-1291-4043-a9aa-16bbd3d35d20") {
      return await alreadyExist("aee59931-1291-4043-a9aa-16bbd3d35d20", 2);
    } else {
      return 0;
    }
  };

  const handleUpdate = async () => {
    try {
      setIsLoading(true);
      if (_isMultipleSelection) {
        await addOrUpdateQuickPicksAndFavoritesMultiple(
          profileData[0]?.quickPickId ? profileData[0].quickPickId : questionId,
          selectedValue?.quickPickAnswerIds!,
          selectedValue?.preferred!
        )
          .then(async (res) => {
            if (res?.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });

              hideModal();
              setUpdateCompleted(true);
              const value = await updateProfilePercentageByQuestion(
                profileData[0]?.quickPickId
                  ? profileData[0].quickPickId
                  : questionId
              );
              console.log("value:", value);
              const res = await updateProfilePercentageValue(
                selectedValue?.preferred ? false : true,
                value
              );
              console.log("result Tag:", res?.data);
              if (!res?.error) {
                setIsProfileUpdated(true);
              } else {
                setIsProfileUpdated(false);
              }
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
          profileData[0]?.quickPickId ? profileData[0].quickPickId : questionId,
          selectedValue?.quickPickAnswerIds[0]!,
          selectedValue?.preferred!
        )
          .then(async (res) => {
            if (res.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });
              hideModal();
              setUpdateCompleted(true);

              selectedValue?.quickPickAnswerIds?.some((id) =>
                profileData?.map((ans) => ans?.quickPickAnswerId)?.includes(id)
              );

              const value = await updateProfilePercentageByQuestion(
                profileData[0]?.quickPickId
                  ? profileData[0].quickPickId
                  : questionId
              );
              const res = await updateProfilePercentageValue(
                selectedValue?.preferred ? false : true,
                value
              );

              console.log("result Tag:", res?.data);
              if (!res?.error) {
                setIsProfileUpdated(true);
              } else {
                setIsProfileUpdated(false);
              }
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
      setIsProfileUpdated(false);
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={() => {
          resetFields();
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
        {mainIsLoading ? (
          <View style={{ alignItems: "center", marginVertical: 40 }}>
            <ActivityIndicator
              animating={true}
              size={"large"}
              color={Colors.primary000}
            />
          </View>
        ) : (
          <View style={{ paddingTop: 10 }}>
            <EditQA
              data={profileData}
              questionId={questionId}
              selectedValue={setSelectedValue}
              isEnablePreferNotToSay={isEnablePreferNotToSay}
              isMultipleSelection={isMultipleSelection ? true : false}
            />
          </View>
        )}
        <View
          style={{ paddingHorizontal: 10, paddingTop: 0, paddingBottom: 12 }}
        >
          <DButton
            title={"Save & Go back"}
            onPress={() => {
              handleUpdate();
            }}
            isLoading={isLoading}
            isDisabled={mainIsLoading}
            isPrimary
          />
          <Text
            style={cancel}
            onPress={() => {
              resetFields();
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
