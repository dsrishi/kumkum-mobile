import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Image, ScrollView, Text, View } from "react-native";
import React, { FC, useCallback, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { MainProfileType } from "../../../dataTypes";
import { deleteInteractions, getProfileData } from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import AccountSettingCard from "../../ui/molecules/AccountSettingCard";
import { SUPER_DISLIKES } from "../../../graphQl/SuperDislike/superDislikes";
import { ActivityIndicator } from "react-native-paper";
import { Colors } from "../../../../globalStyles";
import { UNMATCHED } from "../../../graphQl/UnmatchedUser/unMatches";
import { useToast } from "react-native-toast-notifications";

const AccountSettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.AccountSettingsScreen>["navigation"]
    >();

    const toast = useToast();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.AccountSettingsScreen>["route"]
    >();
  const { isUnmatched } = route.params as { isUnmatched: boolean };
  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const {
    data: response,
    loading: isLoading,
    refetch,
  } = useGqlQuery(isUnmatched ? UNMATCHED : SUPER_DISLIKES);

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

  const onViewMore = (id: string) => {
    //navigation.navigate(ScreenNames.ViewProfileScreen, { id });
    console.log("View More", id);
  };

  const onPress = async (id: string) => {
    //createMessageRoom(id);
    console.log("Chat", id);
    if(isUnmatched){
    await deleteInteractions(id)
    }else{
    const res = await deleteInteractions(id)
    if(res.error){
      toast.show("Something went wrong!", {
        type: "danger",
      });
    }else{
      toast.show("Change is updated successfully", {
        type: "success",
      });
    }
  }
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
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        {!(response?.superDislikes && response?.superDislikes?.data?.length) ? (
          <View style={headingWrapper}>
            <Text style={heading}>
              {isUnmatched
                ? "No Unmatched Users"
                : "No Profiles I didn’t want to see again"}{" "}
              👀
            </Text>
            <Text style={subHeading}>
              {isUnmatched
                ? `You don't have any unmatched users.`
                : `You don't have any profiles you didn't want to see again.`}
            </Text>
          </View>
        ) : (
          <View style={headingWrapper}>
            <Text style={heading}>
              {isUnmatched
                ? `Unmatched Users`
                : `Profiles I didn’t want to see again`}
            </Text>
            <Text style={subHeading}>
              {isUnmatched
                ? `You've unmatched these Users during your chats.`
                : `You've Super Disliked these Users during browsing your profile suggestions.`}
            </Text>
          </View>
        )}
        <View style={{ flex: 6 }}>
          {isLoading ? (
            response?.superDislikes &&
            <ActivityIndicator
              style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
              size="large"
              animating={true}
              color={Colors.primary000}
            />
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ maxHeight: "85%", marginTop: isUnmatched ? 0 : 15 }}
            >
              {(response?.superDislikes && response?.superDislikes?.data?.length > 0) &&
                response?.superDislikes?.data?.map((profile: any) => (
                  <AccountSettingCard
                    key={profile.id}
                    id={profile.id}
                    displayName={profile.displayName}
                    dateOfBirth={profile.dateOfBirth}
                    bio={profile.bio}
                    percentage={profile.score}
                    btnTitle={
                      isUnmatched ? "Revive Unmatch" : "Undo Super Dislike"
                    }
                    onPressChat={onPress}
                    onViewMore={onViewMore}
                  />
                ))}
            </ScrollView>
          )}
        </View>
      </View>
    </View>
  );
};

export default AccountSettingsScreen;
