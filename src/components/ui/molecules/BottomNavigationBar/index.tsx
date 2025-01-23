import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Text, TouchableOpacity, View } from "react-native";

import { BottomNavigationScreens } from "../../../../constants";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import IconFA from "react-native-vector-icons/FontAwesome";
import IconFAV from "react-native-vector-icons/FontAwesome5";
import IconM from "react-native-vector-icons/MaterialCommunityIcons";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import HeartListIcon from "./HeartListIcon";

interface Props {
  screenName: string;
}

const BottomNavigationBar: FC<Props> = ({ screenName }) => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.SuggestionsScreen>["navigation"]
    >();
  const {
    container,
    innerContainer,
    menuItemWrapper,
    menuText,
    selectedMenuItemWrapper,
  } = styles();
  return (
    <View style={container}>
      <View style={innerContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenNames.MainProfileScreen);
          }}
          style={
            screenName === BottomNavigationScreens.PROFILE
              ? selectedMenuItemWrapper
              : menuItemWrapper
          }
        >
          <IconFA name="user-o" size={20} color="white" />
          <Text style={menuText}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenNames.ChatMainScreen);
          }}
          style={
            screenName === BottomNavigationScreens.MESSAGES
              ? selectedMenuItemWrapper
              : menuItemWrapper
          }
        >
          <IconM name="message-text-outline" size={20} color="white" />
          <Text style={menuText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenNames.SuggestionsScreen);
          }}
          style={
            screenName === BottomNavigationScreens.SUGGESTIONS
              ? selectedMenuItemWrapper
              : menuItemWrapper
          }
        >
          {/* <IconF name="sliders" size={20} color="white" /> */}
          <HeartListIcon height={20} width={20} color="white" />
          <Text style={menuText}>Suggestions</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenNames.MatchMainScreen);
          }}
          style={
            screenName === BottomNavigationScreens.MATCHES
              ? selectedMenuItemWrapper
              : menuItemWrapper
          }
        >
          <IconFA name="heart-o" size={20} color="white" />
          <Text style={menuText}>Matches</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(ScreenNames.PremiumScreen);
          }}
          style={
            screenName === BottomNavigationScreens.PREMIUM
              ? selectedMenuItemWrapper
              : menuItemWrapper
          }
        >
          <IconFAV name="crown" size={20} color="white" />
          <Text style={menuText}>Premium</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BottomNavigationBar;
