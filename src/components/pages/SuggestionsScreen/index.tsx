import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  FlatList,
  Image,
  ListRenderItem,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useEffect, useRef, useState } from "react";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MainProfilePreviewCard from "../../ui/organisms/MainProfilePreviewCard";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const SuggestionsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.SuggestionsScreen>["navigation"]
    >();

  //   const [data, setData] = useState(["Card 1", "Card 2", "Card 3", "Card 4"]);
  const flatListRef = useRef<FlatList<string>>(null);
  const currentIndex = useRef(0);

  const data = ["Card 1", "Card 2", "Card 3", "Card 4"];

  const handleSwipe = (index: number) => {
    if (flatListRef.current && currentIndex.current < data.length) {
      flatListRef.current.scrollToIndex({
        index: index + 1,
        animated: true,
      });
    }
    // console.log(data, "data");
    // console.log(currentIndex, "currentIndex before");
    // console.log(index, "index");
    // const newData = [...data];
    // newData.splice(index, 1);
    // setData(newData);

    // // console.log(newData, "newData");

    // currentIndex.current = index + 1;
    // console.log(currentIndex, "currentIndex after");

    // if (flatListRef.current && currentIndex.current < newData.length) {
    //   flatListRef.current.scrollToIndex({
    //     index: currentIndex.current,
    //     animated: true,
    //   });
    // }
  };

  const renderCard: ListRenderItem<string> = ({ item, index }) => {
    return (
      <MainProfilePreviewCard item={item} onSwipe={() => handleSwipe(index)} />
    );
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
            data={data}
            renderItem={renderCard}
          />
        </GestureHandlerRootView>
        <View style={{ bottom: 80, position: "absolute", alignSelf: "center" }}>
          <View style={actionWrapper}>
            <TouchableOpacity style={actionContainer}>
              <Text style={emojiText}>🥴</Text>
              <Text style={actionText}>Super Dislike</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[actionContainer, { paddingLeft: 30 }]}>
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
