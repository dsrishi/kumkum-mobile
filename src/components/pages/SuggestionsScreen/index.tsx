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
  FilteredValues,
  HoroscopePersonDetailsType,
  LocationType,
  MainProfileType,
  MatchProfileDataType,
  MatchProfileResponseType,
} from "../../../dataTypes";
import React, { FC, useCallback, useEffect, useRef, useState } from "react";
import {
  addInteraction,
  getFilteredValues,
  getProfileData,
} from "../../../services/ProfileServices/ProfileService";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../../../helpers/LocationHelper/LocationHelper";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { Colors } from "../../../../globalStyles";
import { GET_MATCH_PROFILES } from "../../../graphQl/HoroscopeQueries/matchProfiles";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import IconF from "react-native-vector-icons/Feather";
import MainProfilePreviewCard from "../../ui/organisms/MainProfilePreviewCard";
import NoFoundModal from "../../ui/organisms/NoFoundModal";
import WarningModal from "../../ui/organisms/WarningModal";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";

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
  const [filterLocation, setFilterLocation] = useState<string>("");
  const [swipeCount, setSwipeCount] = useState<number>(0);
  const [freeSwipeLimitModalVisible, setFreeSwipeLimitModalVisible] =
    useState<boolean>(false);
  const [noFoundModalVisible, setNoFoundModalVisible] = useState<boolean>(true);
  const [filteredValues, setFilteredValues] = useState<FilteredValues>({
    filterDistance: null,
    filterMaxAge: null,
    filterMaxHeight: null,
    filterMinAge: null,
    filterMinHeight: null,
    filterReligion: null,
    filterEducation: null,
    filterCareer: null,
  });

  const navigateToMatchScreen = (partnerId: string, percentage: number) => {
    navigation.navigate(ScreenNames.MatchScreen, {
      partnerId: partnerId,
      percentage: percentage,
    });
  };

  const fetchCurrentLocation = async () => {
    const location: LocationType = (await fetchLocation()) as LocationType;
    await getAddressFromCoordinates(
      location.coords.latitude,
      location.coords.longitude
    ).then((res) => {
      if (res) {
        setFilterLocation(res);
      } else {
        console.log("Error in fetching address from coordinates");
      }
    });
  };

  const fetchFilteredValues = async () => {
    await getFilteredValues().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        if (res?.data && res?.data?.length > 0) {
          setFilteredValues(res.data[0]);
        }
      }
    });
  };

  useFocusEffect(
    useCallback(() => {
      fetchCurrentLocation();
      fetchFilteredValues();
      refetch();
    }, [])
  );

  const {
    data: MatchProfileResponseType,
    loading: boolean,
    refetch,
    error,
  } = useGqlQuery(GET_MATCH_PROFILES, {
    variables: {
      distance: filteredValues.filterDistance,
      maxAge: filteredValues.filterMaxAge,
      minAge: filteredValues.filterMinAge,
      maxHeight: filteredValues.filterMaxHeight,
      minHeight: filteredValues.filterMinHeight,
      religion: filteredValues.filterReligion,
      education: filteredValues.filterEducation,
      career: filteredValues.filterCareer,
      // distance: null,
      // maxAge: null,
      // minAge: null,
      // maxHeight: null,
      // minHeight: null,
      // religion: null,
      // education: null,
      // career: null,
    },
  });

  useFocusEffect(
    useCallback(() => {
      if (freeSwipeLimitModalVisible || swipeCount > 5) {
        setFreeSwipeLimitModalVisible(true);
      }
      if (
        MatchProfileResponseType?.matchProfile?.data.length === swipeCount ||
        MatchProfileResponseType?.matchProfile?.data.length === 0
      ) {
        setNoFoundModalVisible(true);
      } else {
        setNoFoundModalVisible(false);
      }
    }, [
      swipeCount,
      freeSwipeLimitModalVisible,
      noFoundModalVisible,
      MatchProfileResponseType?.matchProfile?.data.length,
    ])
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
    setSwipeCount(swipeCount + 1);
    if (swipeCount === 5) {
      setFreeSwipeLimitModalVisible(true);
    }
    if (
      swipeCount <= 5 &&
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
        navigateToMatchScreen={navigateToMatchScreen}
      />
    );
  };

  const hideFreeSwipeLimitModal = () => {
    setFreeSwipeLimitModalVisible(false);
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

  const navigateToPremiumScreen = () => {
    navigation.navigate(ScreenNames.PremiumScreen);
  };

  const navigateToProfileScreen = () => {
    navigation.navigate(ScreenNames.MainProfileScreen);
  };

  const onClickFilters = () => {
    setNoFoundModalVisible(false);
    navigation.navigate(ScreenNames.FiltersScreen, {
      location: filterLocation,
      filteredValues: filteredValues,
    });
  };

  // const addInteractionsTemp = async () => {
  //   await addInteraction().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else {
  //       console.log("Interaction added", res.data);
  //     }
  //   });
  // };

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
            {MatchProfileResponseType?.matchProfile?.data.length !==
              swipeCount &&
            MatchProfileResponseType?.matchProfile?.data.length !== 0 ? (
              <>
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
                  style={{
                    bottom: 80,
                    position: "absolute",
                    alignSelf: "center",
                  }}
                >
                  <View style={actionWrapper}>
                    <TouchableOpacity style={actionContainer}>
                      <Text style={emojiText}>🥴</Text>
                      <Text style={actionText}>Super Dislike</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {}}
                      style={[actionContainer, { paddingLeft: 30 }]}
                    >
                      <Text style={emojiText}>😍</Text>
                      <Text style={actionText}>Super Like</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            ) : (
              <View>
                <NoFoundModal
                  visible={noFoundModalVisible}
                  title={"We are Sorry!"}
                  descriptionText={
                    "No profiles match your current filters. Try expanding your search criteria."
                  }
                  buttonTitle={"Got it"}
                  hideModal={() => {}}
                  onPressButton={onClickFilters}
                />
              </View>
            )}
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
        <WarningModal
          visible={freeSwipeLimitModalVisible}
          hideModal={hideFreeSwipeLimitModal}
          onPressButton={navigateToPremiumScreen}
          title={"You've reached your Profile view limit for today."}
          descriptionValue={
            "Check back tomorrow, or upgrade to Premium for more profiles."
          }
          buttonTitle={"Upgrade to Premium"}
          skipTextEnabled={true}
          skipTextValue={"I’ll be back Tomorrow"}
          onPressSkip={navigateToProfileScreen}
          isCloseIconVisible={false}
        />
      </View>
    </View>
  );
};

export default SuggestionsScreen;
