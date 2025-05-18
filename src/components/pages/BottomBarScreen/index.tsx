import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {FC} from 'react';
import MainProfileScreen from '../Profile/MainProfile';
import ChatMainScreen from '../Chat/ChatMainScreen';
import SuggestionsScreen from '../SuggestionsScreen';
import MatchMainScreen from '../MatchListScreen/MatchListMainScreen';
import PremiumScreen from '../PremiumScreen';
import CustombottomTabUI from './CustombottomTabUI';

const BottomBarScreen: FC = () => {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      initialRouteName={'SuggestionsScreen'}
      tabBar={props =>
        <CustombottomTabUI {...props} />
      }
      screenOptions={{
        header: () => null,
        tabBarStyle: {
          display: 'flex',
        },
        
      }}>
      <Tab.Screen name="MainProfileScreen" options={{title: 'Profile'}} component={MainProfileScreen} />
      <Tab.Screen name="ChatMainScreen" options={{title: 'Messages'}} component={ChatMainScreen} />
      <Tab.Screen name="SuggestionsScreen" options={{title: 'Suggestion'}} component={SuggestionsScreen} />
      <Tab.Screen name="MatchMainScreen" options={{title: 'Matches'}} component={MatchMainScreen} />
      <Tab.Screen name="PremiumScreen" options={{title: 'Premium'}} component={PremiumScreen} />
    </Tab.Navigator>
  );
};

export default BottomBarScreen;
