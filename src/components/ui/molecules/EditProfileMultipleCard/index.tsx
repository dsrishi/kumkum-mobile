import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import IconO from "react-native-vector-icons/Octicons";
import styles from "./styles";

interface Props {
  mainTitle?: string;
  title1?: string;
  title2?: string;
  description1?: string;
  description2?: string;
  handleEdit?: () => void;
  option1?: string;
  option2?: string;
  isQuestion?: boolean;
  enableEdit?: boolean;
}

const EditProfileMultipleCard: FC<Props> = ({
  mainTitle,
  title1,
  title2,
  description1,
  description2,
  handleEdit,
  option1,
  option2,
  isQuestion = false,
  enableEdit = false,
}) => {
  const {
    container,
    contentContainer,
    titleText,
    descriptionText,
    optionContainer,
    optionText,
    primaryIconWrapper,
  } = styles();
  return (
    <View style={container}>
      {isQuestion ? (
        <View>
          <Text style={titleText}>{mainTitle}</Text>
        </View>
      ) : null}
      <View style={contentContainer}>
        <View style={{flexDirection:'column', width:'100%',flex:0.9}}>
        <View>
          {isQuestion ? (
            <View style={optionContainer}>
              <Text style={optionText}>{option1}</Text>
            </View>
          ) : (
            <View>
              <Text style={titleText}>{title1}</Text>
              <Text style={descriptionText}>{description1}</Text>
            </View>
          )}
        </View>
       {option2 && <View style={{ marginTop: 6 }}>
          {isQuestion ? (
            <View style={optionContainer}>
              <Text style={optionText}>{option2}</Text>
            </View>
          ) : (
            <View>
              <Text style={titleText}>{title2}</Text>
              <Text style={descriptionText}>{description2}</Text>
            </View>
          )}
        </View>}
        </View>
        <View
          style={{
            flexDirection: "row",
            flex: 0.3,
            justifyContent: "flex-end",
            marginRight: 10,
          }}
        >
          {enableEdit ? (
            <TouchableOpacity onPress={handleEdit}  style={primaryIconWrapper}>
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

export default EditProfileMultipleCard;
