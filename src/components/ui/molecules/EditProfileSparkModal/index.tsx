import { ActivityIndicator, Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useMemo, useState } from "react";
import styles from "./styles";
import { ProfileQuickPickType } from "../../../../dataTypes";
import { useToast } from "react-native-toast-notifications";
import EditQA from "./components/EditQA";
import {
  addOrUpdateQuickPicksAndFavorites,
  addOrUpdateQuickPicksAndFavoritesMultiple,
} from "../../../../services/ProfileServices/ProfileService";
import { Colors } from "../../../../../globalStyles";
import { updateProfilePercentageOnEdit } from "../../../../helpers/Utils/Utils";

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
}) => {
  const _isMultipleSelection = isMultipleSelection
    ? isMultipleSelection
    : false;
  const { modalContainer, headingText, cancel } = styles();
  const [isLoading, setIsLoading] = useState<boolean>(false);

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

  const handleUpdate = async () => {
    if (
      selectedValue &&
      selectedValue?.quickPickAnswerIds &&
      selectedValue?.quickPickAnswerIds?.length > 0
    ) {
      setIsLoading(true);
      if (_isMultipleSelection) {
        await addOrUpdateQuickPicksAndFavoritesMultiple(
          profileData[0].quickPickId,
          selectedValue?.quickPickAnswerIds!,
          selectedValue?.preferred!
        )
          .then(async (res) => {
            if (res.data) {
              toast.show("Changes have been done successfully!", {
                type: "success",
              });
              hideModal();
              setUpdateCompleted(true);
              const result = await updateProfilePercentageOnEdit(
                (profileData && profileData?.length > 0) ? true : false,
                selectedValue?.quickPickAnswerIds?.length > 0 ? true : false,
                questionPercentage(title),
              );
              result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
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
          profileData[0].quickPickId,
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

              selectedValue?.quickPickAnswerIds?.some(id => profileData?.map((ans) => ans?.quickPickAnswerId)?.includes(id))
              
              const result = await updateProfilePercentageOnEdit(
                (profileData && profileData?.length > 0) ? true : false,
                selectedValue?.quickPickAnswerIds?.length > 0 ? true : false,
                questionPercentage(title),
              );
              result ? setIsProfileUpdated(true) : setIsProfileUpdated(false);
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
