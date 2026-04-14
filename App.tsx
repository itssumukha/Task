import React from 'react';
import 'react-native-vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/Homescreen';
import Newtask from './src/screens/Newtaskscreen';

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Newtask" component={Newtask} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
