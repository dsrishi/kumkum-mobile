import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Image, ScrollView, Text, View } from "react-native";
import React, { FC, useEffect, useState } from "react";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import { GET_MATCHED_PROFILES } from "../../../../graphQl/MatchQueries/getMatchedProfiles";
import { MainProfileType } from "../../../../dataTypes";
import MatchCard from "../../../ui/molecules/MatchCard";
import { createChatRoom } from "../../../../services/ChatServices/ChatService";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import { useNavigation } from "@react-navigation/native";

const MatchMainScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.MatchMainScreen>["navigation"]
    >();
  const isNoDataAvailable: boolean = false;

  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const { data: matchedProfiles, loading: matchedProfilesLoading } =
    useGqlQuery(GET_MATCHED_PROFILES);

  const fetchProfileData = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
      }
    });
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  //function for create room for chat
  const createMessageRoom = async (id: string) => {
    const reqUserInfo = {
      id: profileData[0].id,
      firstName: profileData[0].firstName,
      lastName: profileData[0].lastName,
      email: profileData[0].email,
    };
    await createChatRoom(reqUserInfo, id).then((result) => {
      if (result && result.success) {
        navigation.navigate(ScreenNames.ChatMainScreen);
        console.log("Chat room created", result);
      } else {
        console.log("Failed to create chat room");
      }
    });
  };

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
            {matchedProfiles &&
              matchedProfiles?.matches?.data.map((profile: any) => (
                <MatchCard
                  key={profile.id}
                  id={profile.id}
                  displayName={profile.displayName}
                  dateOfBirth={profile.dateOfBirth}
                  bio={profile.bio}
                  onPressChat={createMessageRoom}
                />
              ))}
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
