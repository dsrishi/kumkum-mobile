import { Modal, Portal } from "react-native-paper";
import { Text, View } from "react-native";
import DButton from "../../atoms/DButton";
import React, { FC, useMemo, useState } from "react";
import styles from "./styles";
import { ProfileQuickPickType } from "../../../../dataTypes";
import { useToast } from "react-native-toast-notifications";
import EditQA from "./components/EditQA";
import { addOrUpdateQuickPicksAndFavorites } from "../../../../services/ProfileServices/ProfileService";

interface Props {
  title: string;
  visible: boolean;
  isAdd?: boolean;
  hideModal: () => void;
  profileData: ProfileQuickPickType;
  setUpdateCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  isEnablePreferNotToSay?: boolean;
}

const EditProfileSparkModal: FC<Props> = ({
  title,
  visible,
  hideModal,
  profileData,
  setUpdateCompleted,
  isAdd,
  isEnablePreferNotToSay
}) => {
  const { modalContainer, headingText, cancel } = styles();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const toast = useToast();
  // useMemo(() => {
  //   setBio(profileData?.bio);
  // }, [profileData]);

  const resetFields = () => {
    // setBio(profileData?.bio);
  };

  const [selectedValue, setSelectedValue] = useState<{quickPickAnswerId:string,preferred:boolean}>();
  
  const handleUpdate = async () => {
    if(selectedValue && selectedValue?.quickPickAnswerId){
    setIsLoading(true);
    addOrUpdateQuickPicksAndFavorites(
      profileData.quickPickId,
      selectedValue?.quickPickAnswerId!,
      selectedValue?.preferred!
    ).then((res) => {
      if (res.data) {
        toast.show("Changes have been done successfully!", {
          type: "success",
        });
        hideModal();
        setUpdateCompleted(true);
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
        <View>{title && <Text style={headingText}>{isAdd ? '' : 'Edit'} {title}</Text>}</View>
        <View style={{ paddingTop: 10 }}>
          <EditQA data={profileData} selectedValue={setSelectedValue} isEnablePreferNotToSay={isEnablePreferNotToSay} />
        </View>
        <View style={{ paddingHorizontal: 10, paddingVertical: 50 }}>
          <DButton
            title={"Save & Go back"}
            onPress={() => {
              handleUpdate();
            }}
            isLoading={isLoading}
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
