import { Keyboard, Platform, Pressable, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC, useState } from "react";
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
  questionText?: string;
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
  questionText,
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

  const [isInfoVisible, setIsInfoVisible] = useState<boolean>(false);

  return (
    <View style={{...container, 
    position: 'relative',
    top:0,
    zIndex:isInfoVisible ? 1 : 0,
    elevation:isInfoVisible ? 50 : 0,
    }}>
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
            questionText ? (
              <TouchableOpacity style={{ flex: 5 }} onPress={Keyboard.dismiss}>
                <View style={{ justifyContent: "center", paddingBottom: 20 }}>
                  <TouchableOpacity
                    style={{
                      position: "absolute",
                      right: 15,
                      top: 5,
                      backgroundColor: Colors.primary400,
                      borderRadius: 12,
                      zIndex: 1,
                    }}
                    onPress={()=>setIsInfoVisible(!isInfoVisible)}
                  >
                    <IconA
                  style={{ padding: 10 }}
                  name={"question"}
                  size={18}
                  color={Colors.primary000}
                />
                  </TouchableOpacity>
                  {isInfoVisible ? (
                    <View
                      style={{
                        position: "absolute",
                        flexDirection: "row",
                        zIndex: 1,
                        elevation: (Platform.OS === 'android') ? 50 : 0,
                        backgroundColor: Colors.primary100,
                        padding: 5,
                        borderRadius: 12,
                        right: 15,
                        top: 55,
                        width: 260,
                      }}
                    >
                      <Text style={{color:'#000'}}>
                        {questionText}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={primaryIconWrapper}>
                <IconA
                  style={{ padding: 10 }}
                  name={"question"}
                  size={18}
                  color={Colors.primary000}
                />
              </TouchableOpacity>
            )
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
