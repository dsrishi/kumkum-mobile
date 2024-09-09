import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import IconO from "react-native-vector-icons/Octicons";
import styles from "./styles";

interface Props {
  title: string;
  description?: string;
  option?: string;
  isQuestion?: boolean;
  enableEdit?: boolean;
  handleEdit?: () => void;
  enableVerify?: boolean;
  enableVerifySuccess?: boolean;
  enableAdd?: boolean;
  handleAdd?: () => void;
  enableQuestion?: boolean;
}

const EditProfileCard: FC<Props> = ({
  title,
  description,
  option,
  isQuestion = false,
  enableEdit = false,
  handleEdit,
  enableVerify = false,
  enableVerifySuccess = false,
  enableAdd = false,
  handleAdd,
  enableQuestion = false,
}) => {
  const {
    container,
    contentContainer,
    titleText,
    descriptionText,
    optionContainer,
    optionText,
    primaryIconWrapper,
    successIconBasic,
    addIconWrapper,
  } = styles();
  return (
    <View style={container}>
      <View>
        <Text style={titleText}>{title}</Text>
      </View>
      <View style={contentContainer}>
        <View style={{ flex: 0.7 }}>
          {isQuestion ? (
            <View style={optionContainer}>
              <Text style={optionText}>{option}</Text>
            </View>
          ) : description ? (
            <View>
              <Text style={descriptionText}>{description}</Text>
            </View>
          ) : null}
        </View>
        <View
          style={{
            flexDirection: "row",
            flex: 0.3,
            justifyContent: "flex-end",
            marginRight: 10,
          }}
        >
          {enableVerifySuccess ? (
            <View style={successIconBasic}>
              <IconO name={"verified"} size={20} color={Colors.secondary000} />
            </View>
          ) : null}
          {enableVerify ? (
            <TouchableOpacity style={primaryIconWrapper}>
              <IconO
                style={{ padding: 10 }}
                name={"unverified"}
                size={18}
                color={Colors.primary000}
              />
            </TouchableOpacity>
          ) : null}
          {enableQuestion ? (
            <TouchableOpacity style={primaryIconWrapper}>
              <IconA
                style={{ padding: 10 }}
                name={"question"}
                size={18}
                color={Colors.primary000}
              />
            </TouchableOpacity>
          ) : null}
          {enableAdd ? (
            <TouchableOpacity style={addIconWrapper} onPress={handleAdd}>
              <IconA
                style={{ padding: 10 }}
                name={"plus"}
                size={18}
                color={Colors.primary900}
              />
            </TouchableOpacity>
          ) : null}
          {enableEdit ? (
            <TouchableOpacity style={primaryIconWrapper} onPress={handleEdit}>
              <IconA
                style={{ padding: 10 }}
                name={"edit"}
                size={18}
                color={Colors.primary000}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default EditProfileCard;
