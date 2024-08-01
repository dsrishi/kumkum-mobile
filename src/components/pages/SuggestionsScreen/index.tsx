import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { BottomNavigationScreens, Cards } from "../../../constants";
import {
  FlatList,
  Image,
  ListRenderItem,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useRef } from "react";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { GET_MATCH_PROFILES } from "../../../graphQl/HoroscopeQueries/matchProfiles";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MainProfilePreviewCard from "../../ui/organisms/MainProfilePreviewCard";
import { MatchProfileResponseType } from "../../../dataTypes";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import { useNavigation } from "@react-navigation/native";

const SuggestionsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.SuggestionsScreen>["navigation"]
    >();

  const flatListRef = useRef<FlatList<string>>(null);
  const currentIndex = useRef(0);

  const cardData = Cards;

  const handleSwipe = (index: number) => {
    if (flatListRef.current && currentIndex.current < cardData.length) {
      flatListRef.current.scrollToIndex({
        index: index + 1,
        animated: true,
      });
    }
  };

  const renderCard: ListRenderItem<string> = ({ item, index }) => {
    return (
      <MainProfilePreviewCard
        item={item}
        onSwipe={() => handleSwipe(index)}
        onPressHoroscope={navigateToProfileHoroscopeScreen}
      />
    );
  };

  const navigateToProfileDetails = () => {
    navigation.navigate(ScreenNames.ProfileDetailsScreen);
  };

  const navigateToMatchScreen = () => {
    navigation.navigate(ScreenNames.MatchScreen);
  };

  const navigateToProfileHoroscopeScreen = () => {
    navigation.navigate(ScreenNames.ProfileHoroscopeScreen);
  };

  const { data: MatchProfileResponseType, loading: boolean } =
    useGqlQuery<MatchProfileResponseType>(GET_MATCH_PROFILES, {
      variables: {
        page: 1,
        limit: 10,
        distance: 19,
      },
    });

  console.log(MatchProfileResponseType, boolean);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    actionWrapper,
    actionContainer,
    emojiText,
    actionText,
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
        <GestureHandlerRootView style={{ flex: 1, maxHeight: "80%" }}>
          <FlatList
            style={{ flex: 1 }}
            ref={flatListRef}
            data={cardData}
            renderItem={renderCard}
          />
        </GestureHandlerRootView>
        <View style={{ bottom: 80, position: "absolute", alignSelf: "center" }}>
          <View style={actionWrapper}>
            <TouchableOpacity
              style={actionContainer}
              onPress={navigateToProfileDetails}
            >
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
