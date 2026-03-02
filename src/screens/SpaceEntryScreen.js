import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';

export default function SpaceEntryScreen() {
  const navigation = useNavigation();
  const [spaceNumber, setSpaceNumber] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-6 pt-8 pb-24 max-w-md mx-auto w-full">

          <View className="flex-row items-center justify-between pb-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 z-10">
            <TouchableOpacity
              className="flex w-10 h-10 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/5"
              onPress={() => navigation.goBack()}
            >
              <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
            </TouchableOpacity>
            <Text className="text-lg font-display-bold tracking-tight text-slate-900">ParkCharleston</Text>
            <View className="w-10 h-10"></View>
          </View>

          <View className="text-center mb-10 items-center mt-6">
            <Text className="text-4xl font-display-extrabold tracking-tight mb-4 text-slate-900">Enter Space Number</Text>
            <Text className="text-slate-600 dark:text-slate-400 text-base leading-relaxed text-center font-display px-4">
              Check the number painted on the pavement or on the sign near your vehicle.
            </Text>
          </View>

          <View className="space-y-8 flex-1">
            <View className="relative group mb-8">
              <Text className="block text-sm font-display-semibold uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-2 ml-1">
                Space Number
              </Text>
              <TextInput
                className="w-full text-center text-6xl font-display-bold py-8 rounded-2xl border-2 border-primary/20 bg-white dark:bg-slate-900 placeholder:text-slate-200 text-slate-900 focus:border-primary"
                maxLength={4}
                placeholder="0000"
                keyboardType="number-pad"
                value={spaceNumber}
                onChangeText={setSpaceNumber}
              />
            </View>

            <View className="flex-col gap-4">
              <TouchableOpacity
                className="w-full bg-primary py-5 rounded-xl shadow-lg flex-row items-center justify-center gap-2 mb-4"
                onPress={() => navigation.navigate('BillingSetup')}
              >
                <MaterialIcons name="timer" size={24} color="#0f172a" />
                <Text className="text-slate-900 font-display-bold text-lg">Start Parking</Text>
              </TouchableOpacity>

              <View className="flex-row items-center gap-4 py-2 justify-center mb-4">
                <View className="h-px w-1/3 bg-slate-200 dark:bg-slate-800"></View>
                <Text className="text-xs font-display-bold text-slate-400 uppercase tracking-widest">or</Text>
                <View className="h-px w-1/3 bg-slate-200 dark:bg-slate-800"></View>
              </View>

              <TouchableOpacity className="w-full bg-slate-100 dark:bg-slate-800 py-4 rounded-xl flex-row items-center justify-center gap-3 border border-slate-200 dark:border-slate-700">
                <MaterialIcons name="qr-code-scanner" size={24} color="#0f172a" />
                <Text className="text-slate-900 dark:text-slate-100 font-display-semibold text-lg">Scan QR Code</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="mt-12 p-4 rounded-xl bg-primary/5 border border-primary/10 flex-row items-start gap-4">
            <MaterialIcons name="info" size={24} color="#13ec37" />
            <Text className="flex-1 text-sm text-slate-600 dark:text-slate-400 font-display">
              You can extend your parking session remotely through the app before your time expires.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BottomNav />
    </SafeAreaView>
  );
}