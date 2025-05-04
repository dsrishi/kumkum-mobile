import { Dimensions, ImageBackground, Text, View } from "react-native";
import React, { FC, useEffect, useState } from "react";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import IconI from "react-native-vector-icons/Ionicons";
import { ProfilePictureType } from "../../../../dataTypes";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import { getProfilePictureById } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";

interface Props {
  id: string;
  displayName: string;
  dateOfBirth: string;
  bio: string;
  percentage: number;
  onPressChat: (id: string) => void;
}

const MatchCard: FC<Props> = ({
  id,
  displayName,
  dateOfBirth,
  bio,
  percentage,
  onPressChat,
}) => {
  const { width, height } = Dimensions.get("screen");
  const {
    cardContainer,
    matchCardInner,
    cardImage,
    cardTextWrapper,
    cardNameText,
    cardYrsText,
    matchPercentageText,
    percentageTextWrapper,
    detailRowWrapper,
    detailsText,
  } = styles(width, height);

  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );

  
  useEffect(() => {
    const fetchUploadPictures = async () => {
      await getProfilePictureById(id).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          setUploadPictures(res.data || []);
        }
      });
    };

    fetchUploadPictures();
  }, []);

  return (
    <View style={cardContainer}>
      <View style={matchCardInner}>
        <ImageBackground
          style={cardImage}
          imageStyle={{ resizeMode: "cover", height: 350 }}
          source={{
            uri: uploadPictures[uploadPictures.length - 1]?.blobUrl || require("../../../../assets/blankUser.png"),
          }}
        />
        <View style={cardTextWrapper}>
          <View 
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              borderBottomLeftRadius: 16,
              borderBottomRightRadius: 16,
            }}
          />
          <View
            style={{
              flex: 0.8,
              flexDirection: "row",
              alignSelf: "center",
              justifyContent: "flex-start",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <Text style={cardNameText} numberOfLines={1}>{displayName}</Text>
            <Text style={cardYrsText}>{calculateAge(dateOfBirth)}yrs</Text>
          </View>
          <View style={{ flex: 0.2, marginRight: 10 }}>
            <View>
              <IconI name={"heart"} size={52} color={Colors.primary000} />
              <View style={{
                 position: "absolute",
                 top: percentage >=100 ? 13 : 14,
                 left: percentage >=100 ? 12 : 16,
              }}>
                <Text style={matchPercentageText}>{percentage}%</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={{ flexDirection: "row" }}>
          <Text>👋</Text>
          <Text style={detailsText}>{bio}</Text>
        </View>
      </View>
      <View style={{ marginVertical: 10, marginHorizontal: 10 }}>
        <DButton
          title="Start Chatting Now"
          isPrimary
          onPress={() => {
            onPressChat(id);
          }}
        />
      </View>
    </View>
  );
};

export default MatchCard;
