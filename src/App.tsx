// In App.js in a new project

import '../global.css';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { LogBox } from 'react-native';
import RootStack from './AppNavigator';

LogBox.ignoreLogs([
  'SafeAreaView has been deprecated', // Ignore SafeAreaView deprecation warning
]);

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}
