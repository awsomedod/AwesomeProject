import { createContext, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import MoviesScreen from './movie/MoviesScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TestFlatList from './testFlatList';

const Stack = createNativeStackNavigator();
export const GlobaStateContext = createContext({});

export default function RootStack() {
  const [movie, setMovie] = useState('avengers');

  return (
    <GlobaStateContext.Provider value={{ movie, setMovie }}>
      <SafeAreaProvider>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Movies" component={MoviesScreen} />
          <Stack.Screen name="testFlatList" component={TestFlatList} />
        </Stack.Navigator>
      </SafeAreaProvider>
    </GlobaStateContext.Provider>
  );
}
