import {
  BackHandler,
  Dimensions,
  FlatList,
  ImageBackground,
  ListRenderItem,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import {
  FilteredValues,
  HoroscopePersonDetailsType,
  LocationType,
  MatchProfileDataType,
  ProfilePictureType,
  Screens,
} from "../../../dataTypes";
import React, { FC, useCallback, useEffect, useRef, useState } from "react";
import {
  getCurrentScreen,
  getFilteredValues,
  updateFcmToken,
} from "../../../services/ProfileServices/ProfileService";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../../../helpers/LocationHelper/LocationHelper";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Colors } from "../../../../globalStyles";
import { GET_MATCH_PROFILES } from "../../../graphQl/HoroscopeQueries/matchProfiles";
import IconF from "react-native-vector-icons/Feather";
import MainProfilePreviewCard from "../../ui/organisms/MainProfilePreviewCard";
import NoFoundModal from "../../ui/organisms/NoFoundModal";
import WarningModal from "../../ui/organisms/WarningModal";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import { useGlobalContext } from "../../../context/globalStore";
import { useToast } from "react-native-toast-notifications";
import { ActivityIndicator } from "react-native-paper";
import {
  createProfileSwipeRecord,
  getProfileSwipes,
} from "../../../services/profile_swipes";

const SuggestionsScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SuggestionsScreen>["navigation"]
    >();

  const SWIPE_LIMIT = 5; // Limit for non-premium users

  const toast = useToast();
  const { clear, profileData } = useGlobalContext();

  useEffect(() => {
    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const flatListRef = useRef<FlatList<MatchProfileDataType>>(null);
  const currentIndex = useRef(0);

  // const subscribe = () => {
  //   setIsCardLoading(true);
  //   currentIndex.current = 0;
  //   const unsubscribe = navigation.addListener("focus", () => {

  //     flatListRef.current?.scrollToItem({
  //       animated: false,
  //       item: MatchProfileResponseType?.matchProfile?.data[0],
  //     });
  //   });

  //   setIsCardLoading(false);
  //   return unsubscribe;
  // };

  // const fun = () => {
  //   subscribe();
  //   setIsCardLoading(true);
  //   setTimeout(() => {
  //     setIsCardLoading(false);
  //   }, 500);
  // };

  // useEffect(() => {
  //   fun();
  // }, [navigation]);

  const [currentProfileDetails, setCurrentProfileDetails] =
    React.useState<MatchProfileDataType>();
  const [filterLocation, setFilterLocation] = useState<string>("");
  const [swipeCount, setSwipeCount] = useState<number>(0);
  const [freeSwipeLimitModalVisible, setFreeSwipeLimitModalVisible] =
    useState<boolean>(false);
  const [isCardLoading, setIsCardLoading] = useState<boolean>(false);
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
  const [limitedProfiles, setLimitedProfiles] = useState<
    MatchProfileDataType[]
  >([]);

  const navigateToMatchScreen = (partnerId: string, percentage: number) => {
    navigation.navigate(ScreenNames.MatchScreen, {
      partnerId: partnerId,
      percentage: percentage,
    });
  };

  const fetchCurrentLocation = async () => {
    try {
      const location: LocationType = (await fetchLocation()) as LocationType;
      if (!location?.coords) {
        console.error("Invalid location data");
        return;
      }

      if (location?.coords?.latitude && location?.coords?.longitude) {
        const address = await getAddressFromCoordinates(
          location.coords.latitude,
          location.coords.longitude
        );

        if (address) {
          setFilterLocation(address);
        } else {
          console.error("Error fetching address from coordinates");
        }
      }
    } catch (error) {
      console.error("Error fetching location:", error);
    }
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

  const signUpContinue = async () => {
    const response = await getCurrentScreen();
    if (response.error) {
      console.log("Error in getting current screen", response.error);
    } else {
      if (response.data) {
        if (response.data[0].currentScreen === Screens.SelectRoleScreen) {
          navigation.navigate(ScreenNames.SelectRoleScreen);
        } else if (
          response.data[0].currentScreen === Screens.ShareLocationScreen
        ) {
          navigation.navigate(ScreenNames.ShareLocationScreen);
        } else if (
          response.data[0].currentScreen === Screens.ProfileNameScreen
        ) {
          navigation.navigate(ScreenNames.ProfileNameScreen);
        } else if (
          response.data[0].currentScreen === Screens.GenderSelectionScreen
        ) {
          navigation.navigate(ScreenNames.GenderSelectionScreen);
        } else if (
          response.data[0].currentScreen === Screens.GenderPreferenceScreen
        ) {
          navigation.navigate(ScreenNames.GenderPreferenceScreen);
        } else if (response.data[0].currentScreen === Screens.BirthDayScreen) {
          navigation.navigate(ScreenNames.BirthDayScreen);
        } else if (
          response.data[0].currentScreen === Screens.ProfilePictureMainScreen
        ) {
          navigation.navigate(ScreenNames.ProfilePictureMainScreen);
        } else if (response.data[0].currentScreen === Screens.EducationScreen) {
          navigation.navigate(ScreenNames.EducationScreen);
        } else if (response.data[0].currentScreen === Screens.CareerScreen) {
          navigation.navigate(ScreenNames.CareerScreen);
        } else if (
          response.data[0].currentScreen === Screens.SelectReligionScreen
        ) {
          navigation.navigate(ScreenNames.SelectReligionScreen);
        } else if (
          response.data[0].currentScreen === Screens.PreferedReligionScreen
        ) {
          navigation.navigate(ScreenNames.PreferedReligionScreen);
        } else if (
          response.data[0].currentScreen === Screens.HoroscopeMainScreen
        ) {
          navigation.navigate(ScreenNames.HoroscopeMainScreen);
        } else if (
          response.data[0].currentScreen === Screens.SelectHeightScreen
        ) {
          navigation.navigate(ScreenNames.SelectHeightScreen);
        } else if (
          response.data[0].currentScreen === Screens.QuickPicksScreen
        ) {
          navigation.navigate(ScreenNames.QuickPicksScreen);
        } else if (response.data[0].currentScreen === Screens.FavouriteScreen) {
          navigation.navigate(ScreenNames.FavouriteScreen);
        } else if (
          response.data[0].currentScreen === Screens.BioShareDetailsScreen
        ) {
          navigation.navigate(ScreenNames.BioShareDetailsScreen);
        } else if (
          response.data[0].currentScreen === Screens.ConfirmBioScreen
        ) {
          navigation.navigate(ScreenNames.ConfirmBioScreen);
        } else if (
          response.data[0].currentScreen === Screens.MainProfileScreen
        ) {
          navigation.navigate(ScreenNames.HomeScreen, {
            screen: ScreenNames.SuggestionsScreen,
          });
        }
      }
    }
  };

  const initialSwipeCount = async () => {
    const { data, error } = await getProfileSwipes();
    
    if (error) {
      console.error("Error fetching swipe limit:", error);
      return;
    }

    if (data) {
      setSwipeCount(data ? data : 0);
    } else {
      setSwipeCount(0);
    }
  };

  useFocusEffect(
    useCallback(() => {
      //subscribe();
      initialSwipeCount();
      currentIndex.current = 0;
      updateFcmToken();
      signUpContinue();
      fetchCurrentLocation();
      fetchFilteredValues();
      refetch();
    }, [])
  );

  const {
    data: MatchProfileResponseType,
    loading: isLoading,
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
    },
    fetchPolicy: "network-only",
    onError: async (error) => {
      if (error.message.includes("JWT expired")) {
        clear();
        navigation.navigate(ScreenNames.LogInScreen);
      }
    },
  });

  // Filter profiles based on premium status
  useEffect(() => {
    if (MatchProfileResponseType?.matchProfile?.data) {
      // Check if user has premium
      const hasPremium = profileData?.premium === true;

      // If user has premium, show all profiles, otherwise limit to 5
      if (hasPremium) {
        setLimitedProfiles(MatchProfileResponseType.matchProfile.data);
      } else {
        // Limit to 5 profiles for non-premium users
        setLimitedProfiles(
          MatchProfileResponseType.matchProfile.data.slice(0, SWIPE_LIMIT)
        );
      }
    }
  }, [MatchProfileResponseType?.matchProfile?.data, profileData?.premium]);

  // useFocusEffect(
  //   useCallback(() => {
  //     if (
  //       MatchProfileResponseType?.matchProfile?.data?.length > 0 &&
  //       flatListRef.current
  //     ) {
  //       setIsCardLoading(true);
  //       flatListRef.current?.scrollToIndex({
  //         index: 0,
  //         animated: false,
  //         viewPosition: 0,
  //       });
  //       setIsCardLoading(false);
  //     }
  //   }, [JSON.stringify(MatchProfileResponseType?.matchProfile?.data)])
  // );

  // console.log(
  //   "MatchProfileResponseType",
  //   MatchProfileResponseType?.matchProfile?.data,
  //   "Data length",
  //   MatchProfileResponseType?.matchProfile?.data.length
  // );

  useFocusEffect(
    useCallback(() => {
      // if (error && !MatchProfileResponseType) {
      //   navigation.navigate(ScreenNames.LogInScreen);
      // }
      if (freeSwipeLimitModalVisible || swipeCount > limitedProfiles.length) {
        setFreeSwipeLimitModalVisible(true);
      }
      if (
        limitedProfiles.length === swipeCount ||
        limitedProfiles.length === 0
      ) {
        setNoFoundModalVisible(true);
      } else {
        setNoFoundModalVisible(false);
      }
    }, [
      swipeCount,
      freeSwipeLimitModalVisible,
      noFoundModalVisible,
      limitedProfiles.length,
      error,
    ])
  );

  useEffect(() => {
    //profile percentage issue check
    if (limitedProfiles && limitedProfiles.length > 0) {
      setCurrentProfileDetails(limitedProfiles[currentIndex.current]);
    }
  }, [JSON.stringify(limitedProfiles)]);

  const handleSwipe = async (index: number) => {
    setSwipeCount(swipeCount + 1);
    await createProfileSwipeRecord(swipeCount + 1);
    if (swipeCount > limitedProfiles?.length) {
      setFreeSwipeLimitModalVisible(true);
      return;
    }

    const nextIndex = index + 1;
    if (
      swipeCount <= limitedProfiles?.length &&
      flatListRef.current &&
      nextIndex < (limitedProfiles?.length || 0)
    ) {
      // Increment current index
      currentIndex.current = nextIndex;

      // nextItemIndex.current = index + 1;

      // Update current profile details
      setCurrentProfileDetails(limitedProfiles[nextIndex]);

      // Scroll to next index with animation
      await new Promise((resolve) => {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
          viewPosition: 0,
        });
        setTimeout(resolve, 300); // Match animation duration
      });
    }
  };

  // const renderCard: ListRenderItem<MatchProfileDataType> = ({
  //   item,
  //   index,
  // }) => {
  //   // Only render the card if it's the current index
  //   // if (!item || index !== currentIndex.current) {
  //   //   return null;
  //   // }

  //   if (loading) {
  //     return (
  //       <View
  //         style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
  //       >
  //         <ActivityIndicator size="large" color={Colors.primary1000} />
  //       </View>
  //     );
  //   }

  //   return (
  //     <MainProfilePreviewCard
  //       item={item}
  //       onSwipe={() => handleSwipe(index)}
  //       onPressHoroscope={navigateToProfileHoroscopeScreen}
  //       onPressViewMore={navigateToProfileDetails}
  //       navigateToMatchScreen={navigateToMatchScreen}
  //       onBlockUser={handleBlockUser}
  //     />
  //   );
  // };

  // useFocusEffect(useCallback(() => {
  //   if(flatListRef.current){
  //     renderCard({item: MatchProfileResponseType?.matchProfile?.data[nextItemIndex.current], index: nextItemIndex.current});
  //   }
  // }, [nextItemIndex.current]));
  const renderCard: ListRenderItem<MatchProfileDataType> = ({
    item,
    index,
  }) => {
    // if (loading) {
    //   return (
    //     <View
    //       style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    //     >
    //       <ActivityIndicator size="large" color={Colors.primary1000} />
    //     </View>
    //   );
    // }

    // Get next item for stacked view
    const nextItem = limitedProfiles[index + 1];
    const isCurrentCard = index === currentIndex.current;

    if (!isCurrentCard) {
      return null; // Don't render non-current cards
    }

    return (
      <View
        style={{
          position: "relative",

          width: "100%",
          height: "100%",
          opacity: isCurrentCard ? 1 : 0,
        }}
      >
        {/* Render next card in background if it exists */}
        {/* {isCurrentCard && nextItem && (
          <View
            style={{
              position: "absolute",
              zIndex: -100,
              width: "100%",
              height: "100%",
              transform: [{ scale: 0.95 }],
              opacity: 0.8,
            }}
          >
            <MainProfilePreviewCard
              item={nextItem}
              onSwipe={() => {}}
              onPressHoroscope={navigateToProfileHoroscopeScreen}
              onPressViewMore={navigateToProfileDetails}
              navigateToMatchScreen={navigateToMatchScreen}
              // onReportUser={handleReportUser}
              hideEmoji={true}
              isLoading={false}
              // disabled={true}
            />
          </View>
        )} */}
        {/* Current card */}
        <MainProfilePreviewCard
          item={item}
          onSwipe={() => handleSwipe(index)}
          onPressHoroscope={navigateToProfileHoroscopeScreen}
          onPressViewMore={navigateToProfileDetails}
          navigateToMatchScreen={navigateToMatchScreen}
          // onReportUser={handleReportUser}
          isLoading={isCardLoading}
        />
      </View>
    );
  };
  const hideFreeSwipeLimitModal = () => {
    setFreeSwipeLimitModalVisible(false);
  };

  const fetchGirlAndBoyDetails = () => {
    if (!profileData || !profileData?.id || !currentProfileDetails?.profile) {
      return { boyDetails: undefined, girlDetails: undefined };
    }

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

    const userGender = profileData.gender;
    const matchingGender = currentProfileDetails?.profile.gender;

    // Set boyDetails with safe string conversions
    boyDetails.latitude = profileData?.latitude
      ? profileData.latitude.toString()
      : "";
    boyDetails.longitude = profileData?.longitude
      ? profileData.longitude.toString()
      : "";
    boyDetails.birthDateTime = profileData.dateOfBirth || "";
    boyDetails.birthPlace = profileData.birthPlace || "";
    boyDetails.gender = profileData.gender || "";

    // Set girlDetails with safe string conversions
    girlDetails.latitude = currentProfileDetails?.profile.latitude
      ? currentProfileDetails.profile.latitude.toString()
      : "";
    girlDetails.longitude = currentProfileDetails?.profile.longitude
      ? currentProfileDetails.profile.longitude.toString()
      : "";
    girlDetails.birthDateTime =
      currentProfileDetails?.profile.dateOfBirth || "";
    girlDetails.birthPlace = currentProfileDetails?.profile.birthPlace || "";
    girlDetails.gender = currentProfileDetails?.profile.gender || "";

    return { boyDetails, girlDetails };
  };

  const navigateToProfileHoroscopeScreen = () => {
    const { boyDetails, girlDetails } = fetchGirlAndBoyDetails();
    navigation.navigate(ScreenNames.ProfileHoroscopeScreen, {
      boyDetails: boyDetails,
      girlDetails: girlDetails,
    });
  };

  const navigateToProfileDetails = (profileImages: ProfilePictureType[]) => {
    const { boyDetails, girlDetails } = fetchGirlAndBoyDetails();

    // Make sure all required values are properly defined and not null
    if (
      boyDetails &&
      girlDetails &&
      currentProfileDetails?.profile?.id &&
      typeof boyDetails.latitude === "string" &&
      typeof boyDetails.longitude === "string" &&
      typeof girlDetails.latitude === "string" &&
      typeof girlDetails.longitude === "string"
    ) {
      navigation.navigate(ScreenNames.ProfileDetailsScreen, {
        profileImages: profileImages,
        profileData: currentProfileDetails,
        boyDetails: boyDetails,
        girlDetails: girlDetails,
      });
    } else {
      // Show a toast or handle the case where some data is missing
      toast.show("Unable to view profile details", {
        type: "danger",
        duration: 3000,
      });
    }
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

  const onClickMainProfile = () => {
    setNoFoundModalVisible(false);
    navigation.navigate(ScreenNames.MainProfileScreen);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    filterIconWrapper,
  } = styles();

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../assets/splash_gradient.png")}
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
              {isLoading && (
                <ActivityIndicator
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    flex: 8,
                  }}
                  size="large"
                  color={Colors.primary000}
                />
              )}
            </>
          ) : (
            <>
              <TouchableOpacity
                style={filterIconWrapper}
                onPress={onClickFilters}
              >
                <IconF
                  style={{ padding: "3%" }}
                  name={"sliders"}
                  size={20}
                  color={Colors.primary900}
                />
              </TouchableOpacity>
              {isCardLoading ? (
                <ActivityIndicator
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    flex: 8,
                  }}
                  size="large"
                  color={Colors.primary000}
                />
              ) : limitedProfiles.length !== swipeCount &&
                limitedProfiles.length !== 0 ? (
                <FlatList
                  style={{
                    flexGrow: 1,
                  }}
                  initialScrollIndex={currentIndex.current}
                  ref={flatListRef}
                  data={limitedProfiles || []}
                  renderItem={renderCard}
                  scrollEnabled={false}
                  removeClippedSubviews={false}
                  initialNumToRender={2}
                  maxToRenderPerBatch={2}
                  windowSize={2}
                  keyExtractor={(item) => item.profile.id}
                  onScrollToIndexFailed={(info) => {
                    const wait = new Promise((resolve) =>
                      setTimeout(resolve, 500)
                    );
                    wait.then(() => {
                      if (flatListRef.current) {
                        flatListRef.current.scrollToIndex({
                          index: currentIndex.current,
                          animated: true,
                          viewPosition: 0,
                        });
                      }
                    });
                  }}
                />
              ) : (
                <View
                  style={{
                    flexGrow: 1,
                  }}
                >
                  <NoFoundModal
                    visible={noFoundModalVisible}
                    title={"We are Sorry!"}
                    descriptionText={
                      profileData?.profilePercentage! > 70
                        ? profileData?.premium
                          ? `No profiles match your current filters. Try expanding your search criteria.`
                          : `You've reached your limit of 5 profiles. Upgrade to Premium for unlimited profiles.`
                        : `No profiles match your current filters. Update your percentage for better suggestions`
                    }
                    buttonTitle={"Got it"}
                    hideModal={() => {}}
                    onPressButton={
                      profileData?.profilePercentage! > 70
                        ? profileData?.premium
                          ? onClickFilters
                          : navigateToPremiumScreen
                        : onClickMainProfile
                    }
                  />
                </View>
              )}
            </>
          )}

          {/* <BottomNavigationBar
            screenName={BottomNavigationScreens.SUGGESTIONS}
          /> */}

          <WarningModal
            visible={freeSwipeLimitModalVisible}
            hideModal={hideFreeSwipeLimitModal}
            onPressButton={navigateToPremiumScreen}
            title={"You've reached your Profile view limit for today."}
            descriptionValue={
              profileData?.premium
                ? "Check back tomorrow for new profiles."
                : "Check back tomorrow, or upgrade to Premium for more profiles."
            }
            buttonTitle={"Upgrade to Premium"}
            skipTextEnabled={true}
            skipTextValue={"I'll be back Tomorrow"}
            onPressSkip={navigateToProfileScreen}
            isCloseIconVisible={false}
          />
        </View>
      </ImageBackground>
    </>
  );
};

export default SuggestionsScreen;
