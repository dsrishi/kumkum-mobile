import { Image, Text, View } from "react-native";
import React, { FC } from "react";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../atoms/DButton";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";

const MatchCard: FC = () => {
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
  } = styles();
  return (
    <View style={cardContainer}>
      <View style={matchCardInner}>
        <Image
          style={cardImage}
          resizeMode="cover"
          source={require("../../../../assets/profile_image_preview_2.png")}
        />
        <View style={cardTextWrapper}>
          <View
            style={{
              flex: 0.8,
              flexDirection: "row",
              alignSelf: "flex-end",
              marginBottom: 10,
            }}
          >
            <Text style={cardNameText}>Nim_89R</Text>
            <Text style={cardYrsText}>36yrs</Text>
          </View>
          <View style={{ flex: 0.2, marginRight: 10 }}>
            <View>
              <IconI name={"heart"} size={50} color={Colors.primary000} />
              <View style={percentageTextWrapper}>
                <Text style={matchPercentageText}>73%</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={{ flexDirection: "row" }}>
          <Text>👋</Text>
          <Text style={detailsText}>
            Bookworm by day, karaoke champion by night. Looking for someone who
            can appreciate both my quiet side and my love for belting out a good
            tune!
          </Text>
        </View>
      </View>
      <View style={{ marginVertical: 10, marginHorizontal: 10 }}>
        <DButton title="Start Chatting Now" isPrimary />
      </View>
    </View>
  );
};

export default MatchCard;
