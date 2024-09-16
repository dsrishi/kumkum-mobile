import {
  ActivityIndicator,
  FlatList,
  Image,
  ListRenderItem,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  HoroscopePersonDetailsType,
  MainProfileType,
  MatchProfileDataType,
  MatchProfileResponseType,
} from "../../../dataTypes";
import React, { FC, useEffect, useRef, useState } from "react";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { Colors } from "../../../../globalStyles";
import { GET_MATCH_PROFILES } from "../../../graphQl/HoroscopeQueries/matchProfiles";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import IconF from "react-native-vector-icons/Feather";
import MainProfilePreviewCard from "../../ui/organisms/MainProfilePreviewCard";
import { getProfileData } from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import { useNavigation } from "@react-navigation/native";

const SuggestionsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.SuggestionsScreen>["navigation"]
    >();

  const flatListRef = useRef<FlatList<MatchProfileDataType>>(null);
  const currentIndex = useRef(0);

  const [currentProfileDetails, setCurrentProfileDetails] =
    React.useState<MatchProfileDataType>();
  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const navigateToMatchScreen = () => {
    navigation.navigate(ScreenNames.MatchScreen);
  };

  const { data: MatchProfileResponseType, loading: boolean } = useGqlQuery(
    GET_MATCH_PROFILES,
    {
      variables: {
        distance: 90,
      },
    }
  );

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
    if (MatchProfileResponseType) {
      setCurrentProfileDetails(MatchProfileResponseType?.matchProfile?.data[0]);
    }
  }, [MatchProfileResponseType]);

  const handleSwipe = (index: number) => {
    if (
      flatListRef.current &&
      currentIndex.current <
        MatchProfileResponseType?.matchProfile?.data?.length
    ) {
      setCurrentProfileDetails(
        MatchProfileResponseType?.matchProfile?.data[index + 1]
      );
      flatListRef.current.scrollToIndex({
        index: index + 1,
        animated: true,
      });
    }
  };

  const renderCard: ListRenderItem<MatchProfileDataType> = ({
    item,
    index,
  }) => {
    return (
      <MainProfilePreviewCard
        item={item}
        onSwipe={() => handleSwipe(index)}
        onPressHoroscope={navigateToProfileHoroscopeScreen}
        onPressViewMore={navigateToProfileDetails}
      />
    );
  };

  const fetchGirlAndBoyDetails = () => {
    const boyDetails: HoroscopePersonDetailsType = {
      latitude: "",
      longitude: "",
      birthDateTime: "",
      birthPlace: "",
    };
    const girlDetails: HoroscopePersonDetailsType = {
      latitude: "",
      longitude: "",
      birthDateTime: "",
      birthPlace: "",
    };

    const userGender = profileData[0].gender;
    const matchingGender = currentProfileDetails?.profile.gender;

    if (userGender === "Male") {
      boyDetails.latitude = profileData[0].latitude.toString();
      boyDetails.longitude = profileData[0].longitude.toString();
      boyDetails.birthDateTime = profileData[0].dateOfBirth;
      boyDetails.birthPlace = profileData[0].birthPlace;
    } else {
      girlDetails.latitude = profileData[0].latitude.toString();
      girlDetails.longitude = profileData[0].longitude.toString();
      girlDetails.birthDateTime = profileData[0].dateOfBirth;
      girlDetails.birthPlace = profileData[0].birthPlace;
    }

    if (matchingGender === "Male") {
      boyDetails.latitude =
        currentProfileDetails?.profile.latitude?.toString() || "";
      boyDetails.longitude =
        currentProfileDetails?.profile.longitude?.toString() || "";
      boyDetails.birthDateTime =
        currentProfileDetails?.profile.dateOfBirth || "";
      boyDetails.birthPlace = currentProfileDetails?.profile.birthPlace || "";
    } else {
      girlDetails.latitude =
        currentProfileDetails?.profile.latitude?.toString() || "";
      girlDetails.longitude =
        currentProfileDetails?.profile.longitude?.toString() || "";
      girlDetails.birthDateTime =
        currentProfileDetails?.profile.dateOfBirth || "";
      girlDetails.birthPlace = currentProfileDetails?.profile.birthPlace || "";
    }

    return { boyDetails, girlDetails };
  };

  const navigateToProfileHoroscopeScreen = () => {
    const { boyDetails, girlDetails } = fetchGirlAndBoyDetails();
    navigation.navigate(ScreenNames.ProfileHoroscopeScreen, {
      boyDetails: boyDetails,
      girlDetails: girlDetails,
    });
  };

  const navigateToProfileDetails = () => {
    const { boyDetails, girlDetails } = fetchGirlAndBoyDetails();
    navigation.navigate(ScreenNames.ProfileDetailsScreen, {
      profileData: currentProfileDetails,
      boyDetails: boyDetails,
      girlDetails: girlDetails,
    });
  };

  const onClickFilters = () => {
    navigation.navigate(ScreenNames.FiltersScreen);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    actionWrapper,
    actionContainer,
    emojiText,
    actionText,
    filterIconWrapper,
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
        {!MatchProfileResponseType?.matchProfile?.data ? (
          <>
            <TouchableOpacity
              style={filterIconWrapper}
              onPress={onClickFilters}
            >
              <IconF
                style={{ padding: 10 }}
                name={"sliders"}
                size={20}
                color={Colors.primary900}
              />
            </TouchableOpacity>
            <ActivityIndicator
              style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
              size="large"
              color={Colors.primary1000}
            />
          </>
        ) : (
          <>
            <TouchableOpacity
              style={filterIconWrapper}
              onPress={onClickFilters}
            >
              <IconF
                style={{ padding: 10 }}
                name={"sliders"}
                size={20}
                color={Colors.primary900}
              />
            </TouchableOpacity>
            <GestureHandlerRootView
              style={{ flex: 1, maxHeight: "80%", marginTop: -15 }}
            >
              <FlatList
                style={{ flex: 1 }}
                ref={flatListRef}
                data={MatchProfileResponseType?.matchProfile?.data || []}
                renderItem={renderCard}
                scrollEnabled={false}
              />
            </GestureHandlerRootView>
            <View
              style={{ bottom: 80, position: "absolute", alignSelf: "center" }}
            >
              <View style={actionWrapper}>
                <TouchableOpacity style={actionContainer}>
                  <Text style={emojiText}>🥴</Text>
                  <Text style={actionText}>Super Dislike</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={navigateToMatchScreen}
                  style={[actionContainer, { paddingLeft: 30 }]}
                >
                  <Text style={emojiText}>😍</Text>
                  <Text style={actionText}>Super Like</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar
            screenName={BottomNavigationScreens.SUGGESTIONS}
          />
        </View>
      </View>
    </View>
  );
};

export default SuggestionsScreen;
