import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { ChatRoom, MainProfileType } from "../../../../dataTypes";
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import CircularProgressBar from "../../../ui/molecules/CircularProgressBar";
import { Colors } from "../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import IconM from "react-native-vector-icons/MaterialCommunityIcons";
import IconMI from "react-native-vector-icons/MaterialIcons";
import ProfileDetailsSection from "../../../ui/molecules/ProfileDetailsSection";
import { getProfileDataById } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";

const ChatSettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatSettingsScreen>["navigation"]
    >();
  const route =
    useRoute<
      BottomNavigationScreenProps<ScreenNames.ChatSettingsScreen>["route"]
    >();

  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const { chatDetails } = route.params as { chatDetails: ChatRoom };

  const fetchProfileData = async () => {
    await getProfileDataById(chatDetails.partner.id).then((res) => {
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

  console.log("profileData", profileData);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    profileImageSection,
    profileNameText,
    profileDetailsSection,
    navigationText,
    iconView,
    navigationWrapper,
    profileTaskWrapper,
    profileTaskContentWrapper,
    profileTaskHeading,
    profileTaskSubText,
    iconWrapper,
    profileTaskIconWrapper,
    toggleView,
    chatActionWrapper,
    whiteBorder,
    actionText,
    actionIconView,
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
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={navigationWrapper}
            onPress={() => navigation.goBack()}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back to Chat</Text>
          </TouchableOpacity>
        </View>
        <View style={profileImageSection}>
          <View style={{ alignSelf: "center" }}>
            <CircularProgressBar
              progress={35}
              size={100}
              imageSource={{
                uri:
                  String(
                    chatDetails.partner.profile_pictures[
                      chatDetails.partner.profile_pictures.length - 1
                    ].blobUrl
                  ) || "",
              }}
            />
          </View>
          <Text style={profileNameText}>{chatDetails.partner.displayName}</Text>
        </View>
        <View style={{ flex: 6, marginTop: 140 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ bottom: 80 }}
          >
            <View style={profileDetailsSection}>
              <ProfileDetailsSection profileDetails={profileData[0]} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Shared Media</Text>
                  <Text style={profileTaskSubText}>
                    Browse all the images and videos shared in this chat
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <TouchableOpacity style={iconWrapper}>
                    <IconF
                      name="arrow-up-right"
                      size={20}
                      color={Colors.primary000}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Show Active Status</Text>
                  <Text style={profileTaskSubText}>
                    By turning this on your activity will be shown to others and
                    you can see theirs.
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    //value={}
                    onValueChange={() => {}}
                    thumbColor={"#575757"}
                    //trackColor={false: Colors.primary600, true: Colors.primary300}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Enable Read Receipts</Text>
                  <Text style={profileTaskSubText}>
                    Turn on to see if your messages have been read. Others will
                    have the same privilege.
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    //value={}
                    onValueChange={() => {}}
                    thumbColor={"#575757"}
                    //trackColor={false: Colors.primary600, true: Colors.primary300}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Enable Notifications</Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    //value={}
                    onValueChange={() => {}}
                    thumbColor={"#575757"}
                    //trackColor={false: Colors.primary600, true: Colors.primary300}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
            </View>
            <View style={{ flex: 1, marginTop: 20 }}>
              <View>
                <TouchableOpacity style={chatActionWrapper}>
                  <IconA
                    style={actionIconView}
                    name={"delete"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>Delete Chat</Text>
                </TouchableOpacity>
                <View style={whiteBorder} />
                <TouchableOpacity style={chatActionWrapper}>
                  <IconM
                    style={actionIconView}
                    name={"heart-broken"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>Unmatch Person</Text>
                </TouchableOpacity>
                <View style={whiteBorder} />
                <TouchableOpacity style={chatActionWrapper}>
                  <IconMI
                    style={actionIconView}
                    name={"report-gmailerrorred"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>Report Account</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default ChatSettingsScreen;
