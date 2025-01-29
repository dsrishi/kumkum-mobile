import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import IconO from "react-native-vector-icons/Octicons";
import styles from "./styles";

interface Props {
  title?: string;
  description?: string;
  handleEdit?: () => void;
  handleAdd?: () => void;
  options?: string[];
  isQuestion?: boolean;
  enableEdit?: boolean;
  enableAdd?: boolean;
}

const EditProfileMultipleCard: FC<Props> = ({
  title,
  description,
  handleEdit,
  handleAdd,
  options,
  isQuestion = false,
  enableEdit = false,
  enableAdd = false,
}) => {
  const {
    container,
    contentContainer,
    titleText,
    descriptionText,
    optionContainer,
    optionText,
    primaryIconWrapper,
    addIconWrapper,
  } = styles();
  return (
    <View style={container}>
      {isQuestion ? (
        <View>
          <Text style={titleText}>{title}</Text>
        </View>
      ) : null}
      <View style={contentContainer}>
        <View style={{ flex: 0.8 }}>
          {isQuestion ? (
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
              }}
            >
              {options?.map((option, index) => (
                <View key={index} style={optionContainer}>
                  <Text style={optionText}>{option}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View>
              <Text style={descriptionText}>{description}</Text>
            </View>
          )}
        </View>
        {enableEdit && (
          <View
            style={{
              flexDirection: "row",
              flex: 0.2,
              justifyContent: "flex-end",
              marginRight: 10,
              marginTop: 10,
            }}
          >
            <TouchableOpacity onPress={handleEdit} style={primaryIconWrapper}>
              <IconA
                style={{ padding: 10 }}
                name={"edit"}
                size={18}
                color={Colors.primary000}
              />
            </TouchableOpacity>
          </View>
        )}

        {enableAdd && (
          <View
            style={{
              flexDirection: "row",
              flex: 0.3,
              justifyContent: "flex-end",
              marginRight: 10,
              marginTop: 10,
            }}
          >
            <TouchableOpacity onPress={handleAdd} style={addIconWrapper}>
              <IconA
                style={{ padding: 10 }}
                name={"plus"}
                size={18}
                color={Colors.primary900}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default EditProfileMultipleCard;
