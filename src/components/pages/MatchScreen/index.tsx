import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { MainProfileType, ProfilePictureType } from "../../../dataTypes";
import {
  getProfileData,
  getProfileDataById,
  getProfilePictureById,
  getUploadedPictures,
} from "../../../services/ProfileServices/ProfileService";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import IconI from "react-native-vector-icons/Ionicons";
import { calculateAge } from "../../../helpers/Utils/Utils";
import { createChatRoom } from "../../../services/ChatServices/ChatService";
import styles from "./styles";
import { useGlobalContext } from "../../../context/globalStore";
import { useToast } from "react-native-toast-notifications";

const MatchScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.MatchScreen>["navigation"]
    >();

  const route =
    useRoute<AuthStackScreenProps<ScreenNames.MatchScreen>["route"]>();

  const { partnerId, percentage } = route.params as {
    partnerId: string;
    percentage: number;
  };
  const toast = useToast();
  const {profileData} = useGlobalContext();

  const [partnerProfileData, setPartnerProfileData] = useState<
    MainProfileType[]
  >([]);
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );
  const [partnerUploadPictures, setPartnerUploadPictures] = useState<
    ProfilePictureType[]
  >([]);

  const fetchPartnerProfileData = async () => {
    await getProfileDataById(partnerId).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setPartnerProfileData(res.data || []);
      }
    });
  };

  const fetchUploadPictures = async () => {
    await getUploadedPictures().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setUploadPictures(res.data || []);
      }
    });
  };

  const fetchPartnerUploadPictures = async () => {
    await getProfilePictureById(partnerId).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setPartnerUploadPictures(res.data || []);
      }
    });
  };

  //function for create room for chat
  const createMessageRoom = async () => {
    if(profileData?.id && profileData?.firstName && profileData?.lastName && profileData?.email) {
      const reqUserInfo = {
        id: profileData.id,
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: profileData.email,
      };

      await createChatRoom(reqUserInfo, partnerId).then((result) => {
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

  useEffect(() => {
    fetchPartnerProfileData();
    fetchUploadPictures();
    fetchPartnerUploadPictures();
  }, []);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    footerView,
    skipText,
    navigationText,
    iconView,
    navigationWrapper,
    bamText,
    matchContentsWrapper,
    matchCard,
    matchCardInner,
    cardImage,
    cardNameText,
    cardYrsText,
    matchCard2,
    matchCardInner2,
    matchPercentageText,
    cardTextWrapper,
    heartIconWrapper,
    percentageTextWrapper,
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
        <TouchableOpacity style={navigationWrapper}>
          <IconI
            style={iconView}
            name={"arrow-undo-circle-outline"}
            size={20}
            color={Colors.primary600}
          />
          <Text style={navigationText}>Undo</Text>
        </TouchableOpacity>
        <View style={headingWrapper}>
          <Text style={bamText}>Bam! 🎉</Text>
          <Text style={heading}>It's a Match!</Text>
          <Text style={subHeading}>
            Start a conversation within 24 hours before this Match disappears!
          </Text>
        </View>
        <View style={matchContentsWrapper}>
          <View style={matchCard}>
            <View style={matchCardInner}>
              <Image
                style={cardImage}
                resizeMode="cover"
                source={{
                  uri: uploadPictures[uploadPictures?.length - 1]?.blobUrl,
                }}
              />
              <View
                style={{
                  position: "absolute",
                  flexDirection: "row",
                  alignSelf: "flex-start",
                  bottom: 10,
                  paddingLeft: 10,
                }}
              >
                <Text style={cardNameText}>{profileData?.displayName}</Text>
                <Text style={cardYrsText}>
                  {calculateAge(profileData?.dateOfBirth!)}yrs
                </Text>
              </View>
            </View>
          </View>
          <View style={matchCard2}>
            <View style={matchCardInner2}>
              <Image
                style={cardImage}
                resizeMode="cover"
                source={{
                  uri: partnerUploadPictures[partnerUploadPictures.length - 1]
                    ?.blobUrl,
                }}
              />
              <View style={cardTextWrapper}>
                <Text style={cardNameText}>
                  {partnerProfileData[0]?.displayName}
                </Text>
                <Text style={cardYrsText}>
                  {calculateAge(partnerProfileData[0]?.dateOfBirth)}yrs
                </Text>
              </View>
              <View style={heartIconWrapper}>
                <IconI name={"heart"} size={70} color={Colors.primary000} />
              </View>
              <View style={percentageTextWrapper}>
                <Text style={matchPercentageText}>{percentage}%</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={footerView}>
          <View>
            <DButton
              title="Start Chatting Now"
              onPress={createMessageRoom}
              isPrimary
            />
            <Text
              style={skipText}
              onPress={() => {
                navigation.push(ScreenNames.SuggestionsScreen);
              }}
            >
              May be Later
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default MatchScreen;
