import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './types';


import SplashScreen from '../Screens/AuthScreen/SplashScreen';
import LoginScreen from '../Screens/AuthScreen/LoginScreen';
import AppleScreen from '../Screens/AuthScreen/AppleScreen';
import HomeScreen from '../Screens/UserScreen/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const UserNavigation = () => {
  return (
    <Stack.Navigator 
      initialRouteName="SplashScreen" 
      screenOptions={{headerShown: false}}
    >
      {/* Auth Screens */}
 
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="AppleScreen" component={AppleScreen} />
      {/* Main App */}
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
  

      {/* Feature Screens */}
    
    </Stack.Navigator>
  );
};

export default UserNavigation;