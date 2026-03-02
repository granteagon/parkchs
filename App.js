import './global.css';

import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, PublicSans_400Regular, PublicSans_500Medium, PublicSans_600SemiBold, PublicSans_700Bold, PublicSans_800ExtraBold, PublicSans_900Black } from '@expo-google-fonts/public-sans';
import { ActivityIndicator, View } from 'react-native';

import WelcomeScreen from './src/screens/WelcomeScreen';
import SpaceEntryScreen from './src/screens/SpaceEntryScreen';
import BillingSetupScreen from './src/screens/BillingSetupScreen';
import ActiveSessionScreen from './src/screens/ActiveSessionScreen';
import PaymentSuccessScreen from './src/screens/PaymentSuccessScreen';
import VehicleDetailsScreen from './src/screens/VehicleDetailsScreen';
import ProfileSettingsScreen from './src/screens/ProfileSettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  let [fontsLoaded] = useFonts({
    PublicSans_400Regular,
    PublicSans_500Medium,
    PublicSans_600SemiBold,
    PublicSans_700Bold,
    PublicSans_800ExtraBold,
    PublicSans_900Black,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f6f8f6' }}>
        <ActivityIndicator size="large" color="#13ec37" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f6f8f6' } }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SpaceEntry" component={SpaceEntryScreen} />
        <Stack.Screen name="BillingSetup" component={BillingSetupScreen} />
        <Stack.Screen name="ActiveSession" component={ActiveSessionScreen} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
        <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
        <Stack.Screen name="ProfileSettings" component={ProfileSettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}