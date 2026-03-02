import React from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 w-full">
        {/* Header Section */}
        <View className="flex-row items-center p-4 pb-2 justify-between">
          <Text className="text-slate-900 dark:text-slate-100 text-lg font-display-bold leading-tight flex-1 text-center">
            ParkCharleston
          </Text>
        </View>

        {/* Hero Image Section */}
        <View className="px-4 py-3">
          <View className="w-full bg-slate-200 flex-col justify-end overflow-hidden rounded-xl min-h-[320px] shadow-sm">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9QtCym7Wt51xb0IaFuX4p0uYQs1cBoHviFWbf7eWtlRxXecFITGEPugvRA6xbFfea843WCTnT4MIR6P9z2ebERGPy1ZMLficXfjIgwBb8DVwi4XealS8pZf_1wAAEibC90niKbQclkxKcxk3_poM8alCKiOfFPwx1pl72oWKW-RmuZs8npAtDCFBwnOBfDIxno2vBj2_JsV21WC21Ng5xBpKgO_HTEePDXcf9a4_TuR_yjl4uIf3-OsDlUIY3vn3XT00P0_zfJrih' }}
              className="absolute w-full h-full"
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Welcome Message */}
        <View className="px-4 pt-6 pb-3 text-center items-center">
          <Text className="text-slate-900 dark:text-slate-100 text-[32px] font-display-bold leading-tight text-center">
            Welcome to ParkCharleston
          </Text>
          <Text className="text-slate-600 dark:text-slate-400 mt-2 text-base font-display text-center">
            The easiest way to park in the Holy City.
          </Text>
        </View>

        {/* Onboarding Steps */}
        <View className="px-6 mt-4">

          {/* Step 1 */}
          <View className="flex-row mb-2">
            <View className="flex-col items-center mr-3 pt-3">
              <View className="bg-primary/20 p-2 rounded-full flex items-center justify-center">
                <MaterialIcons name="qr-code-scanner" size={24} color="#13ec37" />
              </View>
              <View className="w-[2px] bg-primary/30 h-10 grow mt-1"></View>
            </View>
            <View className="flex-1 flex-col py-3">
              <Text className="text-slate-900 dark:text-slate-100 text-base font-display-bold leading-normal">Scan the QR code</Text>
              <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal mt-1">Find the unique code on any parking meter or signage.</Text>
            </View>
          </View>

          {/* Step 2 */}
          <View className="flex-row mb-2">
            <View className="flex-col items-center mr-3">
               <View className="w-[2px] bg-primary/30 h-2 mb-1"></View>
              <View className="bg-primary/20 p-2 rounded-full flex items-center justify-center">
                <MaterialIcons name="credit-card" size={24} color="#13ec37" />
              </View>
              <View className="w-[2px] bg-primary/30 h-10 grow mt-1"></View>
            </View>
            <View className="flex-1 flex-col py-3">
              <Text className="text-slate-900 dark:text-slate-100 text-base font-display-bold leading-normal">Pay securely</Text>
              <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal mt-1">Quick checkout with Apple Pay, Google Pay, or any major card.</Text>
            </View>
          </View>

          {/* Step 3 */}
          <View className="flex-row">
            <View className="flex-col items-center mr-3 pb-3">
               <View className="w-[2px] bg-primary/30 h-2 mb-1"></View>
              <View className="bg-primary/20 p-2 rounded-full flex items-center justify-center">
                <MaterialIcons name="directions-car" size={24} color="#13ec37" />
              </View>
            </View>
            <View className="flex-1 flex-col py-3">
              <Text className="text-slate-900 dark:text-slate-100 text-base font-display-bold leading-normal">Go on your way</Text>
              <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal mt-1">Receive notifications when your session is about to expire.</Text>
            </View>
          </View>

        </View>

        {/* Pagination Dots */}
        <View className="flex-row w-full items-center justify-center gap-3 py-6">
          <View className="h-2 w-6 rounded-full bg-primary"></View>
          <View className="h-2 w-2 rounded-full bg-primary/30"></View>
          <View className="h-2 w-2 rounded-full bg-primary/30"></View>
        </View>

        {/* Action Button */}
        <View className="px-6 pb-10 mt-auto">
          <TouchableOpacity
            className="w-full bg-primary active:opacity-90 py-4 rounded-xl shadow-lg flex-row items-center justify-center gap-2"
            onPress={() => navigation.navigate('SpaceEntry')}
          >
            <Text className="text-slate-900 font-display-bold text-lg">Get Started</Text>
            <MaterialIcons name="arrow-forward" size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}