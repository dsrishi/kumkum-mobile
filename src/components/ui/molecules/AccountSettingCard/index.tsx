import { ImageBackground, Text, View, TouchableOpacity } from "react-native";
import React, { FC, useEffect, useState } from "react";

import { Colors, FontFamily } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import IconI from "react-native-vector-icons/Ionicons";
import { ProfilePictureType } from "../../../../dataTypes";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import { getProfilePictureById } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";

interface Props {
  id: string;
  chatId?: string;
  displayName: string;
  dateOfBirth: string;
  bio: string;
  percentage: number;
  btnTitle: string;
  onPress: (partnerId: string, chatId: string) => void;
  onViewMore: (id: string) => void;
  isUnmatched: boolean;
}

const AccountSettingCard: FC<Props> = ({
  id,
  chatId,
  displayName,
  dateOfBirth,
  bio,
  percentage,
  btnTitle,
  onPress,
  onViewMore,
  isUnmatched,
}) => {
  const {
    cardContainer,
    matchCardInner,
    cardImage,
    cardTextWrapper,
    cardNameText,
    cardYrsText,
    cardPercentageText,
    matchPercentageText,
    percentageTextWrapper,
    detailRowWrapper,
    detailsText,
  } = styles();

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
            uri: uploadPictures[uploadPictures.length - 1]?.blobUrl,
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
              flexBasis: "55%",
              flexDirection: "column",
              alignSelf: "flex-start",
              padding: 10,
              zIndex: 1,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignSelf: "flex-start",
              }}
            >
              <Text style={[cardNameText]} numberOfLines={1} ellipsizeMode="tail">
                {displayName}
              </Text>
              <Text style={[cardYrsText]}>{calculateAge(dateOfBirth)}yrs</Text>
            </View>
            <Text style={[cardPercentageText]}>
              Completion: {percentage}%
            </Text>
          </View>
          <View style={{ flexBasis: "35%", zIndex: 1, paddingRight: 10 }}>
            <TouchableOpacity
              style={{
                backgroundColor: Colors.primary000,
                paddingVertical: 6,
                paddingHorizontal: 8,
                borderRadius: 16,
              }}
              onPress={() => {
                onViewMore(id);
              }}
            >
              <Text
                style={{
                  fontFamily: FontFamily.interRegular,
                  fontSize: 14,
                  color: Colors.primary100,
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                View More
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={{ flexDirection: "row" }}>
          <Text>👋</Text>
          <Text style={detailsText}>
            {bio?.length > 100 ? bio?.substring(0, 100) + "...." : bio}
          </Text>
        </View>
      </View>
      <View style={{ marginVertical: 10, marginHorizontal: 10 }}>
        <DButton
          title={btnTitle}
          isPrimary
          onPress={() => {
            onPress(id, chatId!);
          }}
        />
      </View>
    </View>
  );
};

export default AccountSettingCard;
