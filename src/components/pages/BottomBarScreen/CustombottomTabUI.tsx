import React, {FC, useEffect, useState} from 'react';
import {Dimensions, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {CommonActions, getFocusedRouteNameFromRoute, useRoute} from '@react-navigation/native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import IconFA from "react-native-vector-icons/FontAwesome";
import IconFAV from "react-native-vector-icons/FontAwesome5";
import IconM from "react-native-vector-icons/MaterialCommunityIcons";
import HeartListIcon from '../../ui/molecules/BottomNavigationBar/HeartListIcon';
import { ScreenNames } from '../../../navigationTypes';
import { Colors, FontFamily, FontSize } from '../../../../globalStyles';
import { responsiveLineHeight } from '../../../utils/tabSizing';

const CustombottomTabUI: FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const {height} = Dimensions.get('window');
  // Initialize activeNav based on the current state index from the navigation
  const [activeNav, setActiveNav] = useState<number>(state.index);
  const handleBottomActiveNavImage = (index: number) => {
    switch (index) {
      case 0:
        return <IconFA name="user-o" size={20} color="white" />;
      case 1:
        return <IconM name="message-text-outline" size={20} color="white" />;
      case 2:
        return <HeartListIcon height={20} width={20} color="white" />;
      case 3:
        return <IconFA name="heart-o" size={20} color="white" />;
      case 4:
        return <IconFAV name="crown" size={20} color="white" />;
      default:
        return <IconFA name="user-o" size={20} color="white" />;
    }
  };

  const defaultScreen = (index: number) => {
    switch (index) {
      case 0:
        return ScreenNames.MainProfileScreen;
      case 1:
        return ScreenNames.ChatMainScreen;
      case 2:
        return ScreenNames.SuggestionsScreen;
      case 3:
        return ScreenNames.MatchMainScreen;
      case 4:
        return ScreenNames.PremiumScreen;
      default:
        return ScreenNames.MainProfileScreen;
    }
  };
  
  const routeHook = useRoute();
  useEffect(() => {
    // This ensures the UI stays in sync with the actual navigation state
    setActiveNav(state.index);
    
    const currentScreen = getFocusedRouteNameFromRoute(routeHook);
    const tabs: string[] = state.routes?.map(route => route?.name);
    if (tabs?.includes(currentScreen!)) {
      setActiveNav(tabs.indexOf(currentScreen!));
    }
  }, [routeHook, state]);

  return (
    <View style={createStyles(insets,height).container}>
      <View style={styles.innerContainer}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = (idx: number) => {
            setActiveNav(idx);
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!event.defaultPrevented) {
              // Use reset action to force navigation to root screen
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: route.name,
                      state: {
                        routes: [{ name: defaultScreen(idx) }],
                        index: 0,
                      },
                    },
                  ],
                })
              );
            }
          };

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? {selected: true} : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={() => {
                onPress(index);
              }}
              style={
                activeNav === index
                  ? styles.selectedMenuItemWrapper
                  : styles.menuItemWrapper
              }
            >
              {handleBottomActiveNavImage(index)}
              <Text style={[styles.menuText,{
                fontSize: height > 800 ? FontSize.sizeXXXS : FontSize.sizeMicro,
              }]}>
                {label as React.ReactNode}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const createStyles = (insets: { bottom: number }, height: number) => StyleSheet.create({
  container: {
    backgroundColor: Colors.primary900,
    paddingHorizontal: 10,
    paddingBottom: insets.bottom + (height > 800 ? 0 : 10),
    paddingVertical: 10,
    width: "100%",
  },
});

const styles = StyleSheet.create({
  innerContainer: {
    backgroundColor: Colors.primary400,
    borderColor: Colors.primary600,
    borderWidth: 0.6,
    borderRadius: 16,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: "3%",
    paddingHorizontal: 12,
    alignItems: "center",
  },
  menuItemWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    width: '18%',
    height: 65,
  },
  menuText: {
    color: Colors.primary100,
    fontFamily: FontFamily.interRegular,
    
    fontWeight: "400",
    lineHeight: 12,
    width: "100%",
    textAlign: "center",
    marginTop: 2,
  },
  selectedMenuItemWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    backgroundColor: Colors.primary000,
    borderRadius: 10,
    width: '18%',
    height: 65,
  },
});

export default CustombottomTabUI;
