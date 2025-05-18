import React, { FC, useEffect, useState } from "react";
import DTextInput from "../../../atoms/DTextInput";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";
import { Text, TextStyle, View, ViewStyle } from "react-native";
import IconI from "react-native-vector-icons/Ionicons";
import { RadioButton } from "react-native-paper";
import { suggestUserName } from "../../../../../graphQl/DisplayName/suggestUserName";
import { updateDisplayNameWithValidate } from "../../../../../services/ProfileServices/ProfileService";

interface Props {
  displayName: string;
  setDisplayName: React.Dispatch<React.SetStateAction<string>>;
  isAlreadyTaken: boolean;
}

const EditDisplayName: FC<Props> = ({
  displayName,
  setDisplayName,
  isAlreadyTaken,
}) => {

  const [isDisplayNameFieldEmpty, setIsDisplayNameFieldEmpty] =
    useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isUse, CanUse] = useState<boolean>(true);

  useEffect(() => {
    // Handle empty display name check
    const isEmpty = !displayName || displayName.length === 0;
    setIsDisplayNameFieldEmpty(isEmpty);
    CanUse(true);
    setSuggestions([]);
    
    // Only check username if not empty
    if (!isEmpty) {
      // Check username availability
      const checkUsername = async () => {
        try {
          const response = await suggestUserName(displayName);
          if (response && response.data) {
            
            if(!response.data.canUse && response.data.suggestions?.length > 0){
              const {data,error} = await updateDisplayNameWithValidate(displayName);
              if(data || !error){
                CanUse(true);
                setSuggestions([]);
              }else{
                CanUse(response.data.canUse);
                setSuggestions(response.data.suggestions || []);
              }
            }
          }
        } catch (error) {
          console.error("Error checking username:", error);
        }
      };
  
      checkUsername();
    }
  }, [displayName]);

  const radioButtonText: TextStyle = {
    color: Colors.primary300,
    fontSize: FontSize.sizeSmall,
    fontFamily: FontFamily.interRegular,
    fontWeight: "400",
    paddingLeft: 10,
    alignSelf: "center",
  };

  const radioButtonItemWrapper: ViewStyle = {
    flexDirection: "row",
    marginBottom: 10,
  };

  return (
    <View>
      <DTextInput
        placeholder="Display Name"
        placeholderTextColor={Colors.primary600}
        value={displayName}
        onChangeText={setDisplayName}
        isFieldEmpty={isDisplayNameFieldEmpty}
        textContentType="familyName"
      />

      <View
        style={{
          flexDirection: "row",
          paddingTop: 5,
          display: isAlreadyTaken || !isUse ? "flex" : "none",
        }}
      >
        <IconI
          style={{ alignSelf: "center", justifyContent: "center" }}
          name={"warning-outline"}
          size={18}
          color={Colors.secondary300}
        />
        <Text
          style={{
            fontFamily: FontFamily.interRegular,
            fontSize: FontSize.sizeXS,
            color: Colors.secondary300,
            fontWeight: "300",
            lineHeight: LineHeight.lineHeightSmall,
            alignSelf: "center",
            justifyContent: "center",
            paddingLeft: 10,
            paddingRight: 20,
          }}
        >
          Sorry, that name's taken. Please try another or choose from
          suggestions below.
        </Text>
      </View>

      {!isUse && suggestions?.length > 0 && (
        <View
          style={{
            paddingTop: 5,
            paddingLeft: 40,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              marginBottom: 10,
            }}
          >
            <RadioButton.Android
              value={suggestions[0]}
              status={displayName === suggestions[0] ? "checked" : "unchecked"}
              onPress={() => setDisplayName(suggestions[0])}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>{suggestions[0]}</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value={suggestions[1]}
              status={displayName === suggestions[1] ? "checked" : "unchecked"}
              onPress={() => setDisplayName(suggestions[1])}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>{suggestions[1]}</Text>
          </View>
          <View style={radioButtonItemWrapper}>
            <RadioButton.Android
              value={suggestions[2]}
              status={displayName === suggestions[2] ? "checked" : "unchecked"}
              onPress={() => setDisplayName(suggestions[2])}
              color={Colors.primary300}
              uncheckedColor={Colors.primary600}
            />
            <Text style={radioButtonText}>{suggestions[2]}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default EditDisplayName;
