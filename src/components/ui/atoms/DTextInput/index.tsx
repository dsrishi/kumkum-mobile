import { Keyboard, Text, TextInput, View, FlatList } from "react-native";
import React, { FC, useState } from "react";

import { Colors } from "../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import {
  GooglePlaceData,
  GooglePlaceDetail,  textContentType,
} from "../../../../dataTypes";
import EnvConfig from "../../../../utils/EnvConfig";
import axios from "axios";

interface Props {
  placeholder?: string;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  onChangeText?: (text: string) => void;
  value?: string;
  keyboardType?: string;
  autoCapitalize?: string;
  autoCorrect?: boolean;
  enableIcon?: boolean;
  iconName?: string;
  onPressIcon?: () => void;
  isFieldEmpty?: boolean;
  emptyFieldText?: string;
  textContentType?: textContentType;
  googleAutocomplete?: boolean;
  setSelectedPlace?: (place: GooglePlaceDetail) => void;
  onPress?: () => void;
  customHeight?: number;
  editable?: boolean;
}

const DTextInput: FC<Props> = ({
  placeholder,
  placeholderTextColor,
  secureTextEntry,
  onChangeText,
  value,
  autoCorrect,
  enableIcon,
  iconName,
  onPressIcon,
  isFieldEmpty = false,
  emptyFieldText,
  textContentType,
  googleAutocomplete,
  setSelectedPlace,
  onPress,
  customHeight,
  editable,
}) => {
  const { inputWrapper, textInputView, inputIcon, warningText } = styles();

  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState([]);

  const fetchPlaceDetails = async (placeId: string) => {
    try {
      const response = await axios.get(
        "https://maps.googleapis.com/maps/api/place/details/json",
        {          params: {
            place_id: placeId,
            key: EnvConfig.GOOGLE_API_KEY,
          },
        }
      );

      const result = response.data.result;
      const location = result.geometry.location;
      setSelectedPlace &&
        setSelectedPlace({
          name: result.name,
          lat: location.lat,
          lng: location.lng,
        });
    } catch (error) {
      console.error("Error fetching place details:", error);
    }
  };

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      try {
        const response = await axios.get(
          "https://maps.googleapis.com/maps/api/place/autocomplete/json",
          {            params: {
              input: text,
              key: EnvConfig.GOOGLE_API_KEY,
            },
          }
        );
        if (response?.data?.status === "OK") {
          setPlaces(response?.data?.predictions || []);
        } else {
          console.error("Error fetching places: ", response?.data?.error_message || "Unknown error");
        }
      } catch (error: any) {
        console.error("Network error fetching places:", error?.message);
      }
    } else {
      setPlaces([]);
    }
  };

  return (
    <View>
      <View style={inputWrapper}>
        {googleAutocomplete ? (
          <View
            style={{
              flex: 1,
              height: customHeight
                ? customHeight
                  ? customHeight
                  : 60
                : "auto",
            }}
          >
            <TextInput
              style={textInputView}
              placeholder={placeholder}
              placeholderTextColor={placeholderTextColor}
              secureTextEntry={secureTextEntry}
              value={query}
              onChangeText={handleSearch}
              autoCorrect={autoCorrect}
              editable={editable}
              textContentType={textContentType}
              blurOnSubmit={false}
              onSubmitEditing={() => Keyboard.dismiss()}
              onPress={onPress}
            />
            <FlatList
              data={places}
              keyExtractor={(item: GooglePlaceData) => item?.place_id}
              renderItem={({ item }) => (
                <Text
                  style={{
                    padding: 10,
                    borderBottomWidth: 1,
                    borderBottomColor: "#eee",
                    color: "#fff",
                  }}
                  onPress={() => {
                    fetchPlaceDetails(item?.place_id);
                    setQuery(item?.description);
                    setPlaces([]);
                  }}
                >
                  {item?.description}
                </Text>
              )}
            />
          </View>
        ) : (
          <TextInput
            style={textInputView}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            secureTextEntry={secureTextEntry}
            editable={editable}
            onChangeText={onChangeText}
            value={value}
            autoCorrect={autoCorrect}
            textContentType={textContentType}
            blurOnSubmit={false}
            onSubmitEditing={() => Keyboard.dismiss()}
            onPress={onPress}
          />
        )}
        {enableIcon ? (
          <IconF
            style={inputIcon}
            name={iconName || ""}
            size={18}
            color={Colors.primary600}
            onPress={onPressIcon}
          />
        ) : null}
      </View>
      {isFieldEmpty ? (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <IconA
            style={{
              color: Colors.secondary300,
              paddingRight: 5,
              paddingTop: 5,
            }}
            name={"warning"}
            size={18}
            color={Colors.primary600}
            onPress={onPressIcon}
          />
          <Text style={warningText}>
            {emptyFieldText ? emptyFieldText : "Fill out this field to continue!"}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
export default DTextInput;
