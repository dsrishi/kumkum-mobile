import { Image, ScrollView, Text, View } from "react-native";
import React, { FC } from "react";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import MatchCard from "../../../ui/molecules/MatchCard";
import styles from "./styles";

const MatchMainScreen: FC = () => {
  const isNoDataAvailable: boolean = false;
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        {isNoDataAvailable ? (
          <View style={headingWrapper}>
            <Text style={heading}>No active matches! 👀</Text>
            <Text style={subHeading}>
              You've either started chatting with your matches or don't have any
              mutual matches from the past 24 hours.
            </Text>
            <Text style={subHeading}>
              Keep engaging with Suggestions to find your perfect match. 💪
            </Text>
          </View>
        ) : (
          <View style={headingWrapper}>
            <Text style={heading}>These are your matches!</Text>
            <Text style={subHeading}>
              You both liked each other within the past 24 hours. Start chatting
              now before the connection fades away.
            </Text>
          </View>
        )}
        <View style={{ flex: 6 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ maxHeight: "85%" }}
          >
            <MatchCard />
            <MatchCard />
          </ScrollView>
        </View>

        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar screenName={BottomNavigationScreens.MATCHES} />
        </View>
      </View>
    </View>
  );
};

export default MatchMainScreen;
