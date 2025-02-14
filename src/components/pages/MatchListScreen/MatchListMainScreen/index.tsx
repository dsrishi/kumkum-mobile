import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import React, { FC, useCallback, useEffect, useState } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import { GET_MATCHED_PROFILES } from "../../../../graphQl/MatchQueries/getMatchedProfiles";
import { MainProfileType } from "../../../../dataTypes";
import MatchCard from "../../../ui/molecules/MatchCard";
import { createChatRoom } from "../../../../services/ChatServices/ChatService";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import DButton from "../../../ui/atoms/DButton";

const MatchMainScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.MatchMainScreen>["navigation"]
    >();
  useEffect(() => {
    const unsubscribe = navigation.addListener("state", (e) => {
      console.log("Navigation state changed:", e);
    });

    return unsubscribe;
  }, [navigation]);

  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const {
    data: matchedProfiles,
    loading: matchedProfilesLoading,
    refetch,
  } = useGqlQuery(GET_MATCHED_PROFILES);

  const fetchProfileData = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
      }
    });
  };

  useFocusEffect(
    useCallback(() => {
      fetchProfileData();
      refetch();
    }, [])
  );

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

  const onPress = () => {
    navigation.push(ScreenNames.SuggestionsScreen);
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

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? Platform.OS === 'ios' ? 20 : 10 : 0,
            },
          ]}
        >
          {!matchedProfiles?.matches?.data?.length ? (
            <View
              style={[
                headingWrapper,
                {
                  gap: 30,
                },
              ]}
            >
              <Text style={heading}>No active matches!</Text>

              <View style={{ alignSelf: "center", paddingTop: "25%" }}>
                <Image
                  source={require("../../../../assets/eyesIcon.png")}
                  style={{ width: 48, height: 48 }}
                />
              </View>
              {/* <Text style={subHeading}>
              You've either started chatting with your matches or don't have any
              mutual matches from the{" "}
              <Text style={{ fontWeight: "bold" }}>past 24 hours.</Text>
            </Text>
            <Text style={subHeading}>
              Keep engaging with Suggestions to find your perfect match. 💪
            </Text> */}

              <Text style={subHeading}>
                No new mutual matches from the past{" "}
                <Text style={{ fontWeight: "bold" }}>24 hours</Text> , or you've
                already started chatting.
              </Text>
              <Text style={subHeading}>
                Keep engaging with suggestions to discover your perfect match!"
                💬✨
              </Text>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  paddingTop: "5%",
                  zIndex: 1,
                }}
              >
                <DButton title="View Suggestions" onPress={onPress} isPrimary />
              </View>
            </View>
          ) : (
            <View style={headingWrapper}>
              <Text style={heading}>These are your matches!</Text>
              <Text style={subHeading}>
                You both liked each other within the past 24 hours. Start
                chatting now before the connection fades away.
              </Text>
            </View>
          )}
          <View style={{ flex: 6 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ flexGrow: 1 }}
            >
              {matchedProfiles &&
                matchedProfiles?.matches?.data.map((profile: any) => (
                  <MatchCard
                    key={profile.id}
                    id={profile.id}
                    displayName={profile.displayName}
                    dateOfBirth={profile.dateOfBirth}
                    bio={profile.bio}
                    percentage={
                      profile?.score
                        ? profile.score > 100
                          ? 100
                          : profile.score
                        : 0
                    }
                    onPressChat={createMessageRoom}
                  />
                ))}
            </ScrollView>
          </View>

          <BottomNavigationBar screenName={BottomNavigationScreens.MATCHES} />
        </View>
      </ImageBackground>
    </>
  );
};

export default MatchMainScreen;
