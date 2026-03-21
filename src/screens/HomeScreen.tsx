import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import Map from '../components/Map';
import TrackCreateScreen from '../screens/TrackCreateScreen';
import TrackListScreen from './TrackListScreen';

const Tab = createBottomTabNavigator();

const HomeScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        backBehavior="firstRoute"
        screenOptions={{ tabBarActiveTintColor: '#0091B5' }}
      >
        <Tab.Screen
          name={'Create track'}
          options={{
            tabBarStyle: { paddingVertical: 3 },
          }}
          component={() => <TrackCreateScreen />}
        />
        <Tab.Screen
          name={'Tracks'}
          options={{
            tabBarStyle: { paddingVertical: 3 },
          }}
          component={() => <TrackListScreen />}
        />
        {/* <Tab.Screen
          name={'Map3'}
          options={{
            tabBarStyle: { paddingVertical: 3 },
          }}
          component={() => <Map />}
        /> */}
      </Tab.Navigator>
    </View>
  );
};

export default HomeScreen;
