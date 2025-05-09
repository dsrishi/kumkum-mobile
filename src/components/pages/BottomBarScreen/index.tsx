import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {FC} from 'react';
import {useKeyboard} from '@react-native-community/hooks';
import MainProfileScreen from '../Profile/MainProfile';
import ChatMainScreen from '../Chat/ChatMainScreen';
import SuggestionsScreen from '../SuggestionsScreen';
import MatchMainScreen from '../MatchListScreen/MatchListMainScreen';
import PremiumScreen from '../PremiumScreen';
import CustombottomTabUI from './CustombottomTabUI';

const BottomBarScreen: FC = () => {
  const Tab = createBottomTabNavigator();
  const keyboard = useKeyboard();

  return (
    <Tab.Navigator
      initialRouteName={'SuggestionsScreen'}
      tabBar={props =>
        !keyboard?.keyboardShown && (
          // <View
          //   style={{
          //     position: 'absolute',
          //     bottom: 0,
          //     left: 0,
          //     right: 0,
          //     elevation: 0,
          //     backgroundColor: 'transparent',
          //     borderTopWidth: 0,
          //   }}>
          <CustombottomTabUI {...props} />
          // </View>
        )
      }
      screenOptions={{
        header: () => null,
        // tabBarStyle: {
        //   display: 'none',
        // },
        
      }}>
      <Tab.Screen name="MainProfileScreen" options={{title: 'Profile'}} component={MainProfileScreen} />
      <Tab.Screen name="ChatMainScreen" options={{title: 'Messages'}} component={ChatMainScreen} />
      <Tab.Screen name="SuggestionsScreen" options={{title: 'Suggestion'}} component={SuggestionsScreen} />
      <Tab.Screen name="MatchMainScreen" options={{title: 'Matches'}} component={MatchMainScreen} />
      {/* <Tab.Screen name="PremiumScreen" options={{title: 'Premium'}} component={PremiumScreen} /> */}
    </Tab.Navigator>
  );
};

export default BottomBarScreen;
