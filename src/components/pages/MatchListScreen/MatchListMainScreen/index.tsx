import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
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
import { GET_MATCHED_PROFILES } from "../../../../graphQl/MatchQueries/getMatchedProfiles";
import MatchCard from "../../../ui/molecules/MatchCard";
import { createChatRoom } from "../../../../services/ChatServices/ChatService";
import styles from "./styles";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import DButton from "../../../ui/atoms/DButton";
import { ActivityIndicator } from "react-native-paper";
import { Colors } from "../../../../../globalStyles";
import { useGlobalContext } from "../../../../context/globalStore";
import { useToast } from "react-native-toast-notifications";

const MatchMainScreen: FC = () => {
  const { profileData } = useGlobalContext();
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.MatchMainScreen>["navigation"]
    >();

  const toast = useToast();

  //   const {
  //   data: matchedProfiles,
  //   loading: matchedProfilesLoading,
  //   refetch,
  // } = useGqlQuery(GET_MATCHED_PROFILES);


  const [matchedProfiles, setMatchedProfiles] = useState<any>(null);
  const [matchedProfilesLoading, setMatchedProfilesLoading] = useState<boolean>(true);
  const [matchedProfilesError, setMatchedProfilesError] = useState<any>(null);
  const { refetch } = useGqlQuery(GET_MATCHED_PROFILES, {
    onCompleted: (data: any) => {
      setMatchedProfiles(data);
      setMatchedProfilesLoading(false);
      setMatchedProfilesError(null);
    },
    onError: (error: any) => {
      setMatchedProfilesError(error);
      setMatchedProfilesLoading(false);
      setMatchedProfiles(null);
    },
    fetchPolicy: 'network-only',
  });

  // fallback for initial fetch
  useEffect(() => {
    setMatchedProfilesLoading(true);
    setMatchedProfilesError(null);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setMatchedProfilesLoading(true);
      setMatchedProfilesError(null);
      try {
        refetch();
      } catch (err) {
        setMatchedProfilesError(err);
        setMatchedProfilesLoading(false);
      }
    }, [])
  );

  //function for create room for chat
  const createMessageRoom = async (id: string) => {
    if (!profileData?.id) {
      console.log("Profile data is missing");
      return;
    }

    const reqUserInfo = {
      id: profileData?.id,
      firstName: profileData?.firstName || "",
      lastName: profileData?.lastName || "",
      email: profileData?.email || "",
    };
    if (reqUserInfo && reqUserInfo.id) {
      await createChatRoom(reqUserInfo, id).then((result) => {
        if (result && result.success) {
          navigation.navigate(ScreenNames.ChatMainScreen);
        } else {
          toast.show("Failed to create chat room. Please try again later.", {
            type: "danger",
          });
        }
      });
    } else {
      toast.show("Profile information is missing. Please try again later.", {
        type: "danger",
      });
    }
  };

  const onPress = () => {
    navigation.push(ScreenNames.SuggestionsScreen);
  };

  const {
    container,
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
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
          {matchedProfilesError ? (
            <View style={[headingWrapper, { gap: 30 }]}> 
              <Text style={heading}>Something went wrong!</Text>
              <Text style={subHeading}>
                We couldn't load your matches. Please check your internet connection and try again.
              </Text>
              <View style={{ width: "100%", alignSelf: "center", paddingTop: "5%", zIndex: 1 }}>
                <DButton title="Retry" onPress={() => {
                  setMatchedProfilesLoading(true);
                  setMatchedProfilesError(null);
                  try {
                    refetch();
                  } catch (err) {
                    setMatchedProfilesError(err);
                    setMatchedProfilesLoading(false);
                  }
                }} isPrimary />
              </View>
            </View>
          ) : !matchedProfiles?.matches?.data?.length ? (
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
            {(matchedProfilesLoading && matchedProfiles?.matches?.data?.length > 0) ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ActivityIndicator
                  animating={matchedProfilesLoading}
                  color={Colors.primary000}
                  size={48}
                />
              </View>
            ) : (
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
                      percentage={profile?.matchPercentage}
                      onPressChat={createMessageRoom}
                    />
                  ))}
              </ScrollView>
            )}
          </View>

          {/* <BottomNavigationBar screenName={BottomNavigationScreens.MATCHES} /> */}
        </View>
      </ImageBackground>
    </>
  );
};

export default MatchMainScreen;
