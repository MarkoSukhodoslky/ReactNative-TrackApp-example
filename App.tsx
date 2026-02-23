import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as LocationProvider } from './src/context/LocationContext';
import { Provider as TrackProvider } from './src/context/TrackContext';
import Map from './src/components/Map';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <TrackProvider>
        <LocationProvider>
          <Stack.Navigator initialRouteName={'Initial'}>
            <Stack.Screen
              options={{
                headerShown: false,
              }}
              name="Initial"
              component={() => <HomeScreen />}
            />
          </Stack.Navigator>
        </LocationProvider>
      </TrackProvider>
    </NavigationContainer>
  );
}

export default App;
