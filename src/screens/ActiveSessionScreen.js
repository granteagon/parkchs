import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';

export default function ActiveSessionScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col">
      {/* Header */}
      <View className="flex-row items-center bg-background-light dark:bg-background-dark p-4 justify-between border-b border-primary/10">
        <TouchableOpacity
          className="flex w-12 h-12 shrink-0 items-center justify-center cursor-pointer"
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-slate-900 dark:text-slate-100 text-lg font-display-bold leading-tight tracking-tight flex-1 text-center pr-12">
          Active Session
        </Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 flex-col items-center px-6 py-8">
        <View className="w-full max-w-md flex-col gap-8">

          {/* App Name */}
          <View className="text-center items-center mb-6">
            <Text className="text-primary tracking-tight text-[32px] font-display-extrabold leading-tight">ParkCharleston</Text>
            <Text className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-display">Charleston, SC</Text>
          </View>

          {/* Space Info Card */}
          <View className="flex-col gap-2 rounded-xl p-8 border border-primary/20 bg-white dark:bg-slate-900/50 shadow-sm text-center items-center mb-6">
            <Text className="text-slate-500 dark:text-slate-400 text-sm font-display-medium uppercase tracking-wider">Parking Space</Text>
            <Text className="text-slate-900 dark:text-slate-100 text-5xl font-display-black leading-tight">A-402</Text>
          </View>

          {/* Countdown Timer */}
          <View className="flex-col gap-6 mb-8">
            <Text className="text-center text-slate-500 dark:text-slate-400 font-display-medium mb-4">Time Remaining</Text>
            <View className="flex-row gap-4 justify-center">

              <View className="flex-col items-center gap-2">
                <View className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10 border-2 border-primary/20">
                  <Text className="text-slate-900 dark:text-slate-100 text-3xl font-display-bold">01</Text>
                </View>
                <Text className="text-slate-500 dark:text-slate-400 text-xs font-display-bold uppercase mt-2">Hours</Text>
              </View>

              <View className="flex-col items-center gap-2">
                <View className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10 border-2 border-primary/20">
                  <Text className="text-slate-900 dark:text-slate-100 text-3xl font-display-bold">24</Text>
                </View>
                <Text className="text-slate-500 dark:text-slate-400 text-xs font-display-bold uppercase mt-2">Minutes</Text>
              </View>

              <View className="flex-col items-center gap-2">
                <View className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10 border-2 border-primary/20">
                  <Text className="text-slate-900 dark:text-slate-100 text-3xl font-display-bold">15</Text>
                </View>
                <Text className="text-slate-500 dark:text-slate-400 text-xs font-display-bold uppercase mt-2">Seconds</Text>
              </View>

            </View>
          </View>

          {/* Map Hint Component */}
          <View className="relative h-32 w-full rounded-xl overflow-hidden border border-primary/10 mb-8">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtHU40h0KlvWWs45d0mJcxwx3snYA_sVyX9GCVHTX1UQ78BcZUWgAdbtiJhVXM0Ims-xc0bm0rGAFammPZeWUnKb-8G0Zkzii3HRx4c2OmBh4xoZCkxV1AcasRj6LeN5wMqSiXj-E3y-Z-9FP_szXR3n3gnooWXkZPR5eBSmwUrykyUK8GBhWo8oY0eZKfc33KghbYALwULtRQd9ABa1aEIsXC_CbzoJQn0K3U5AkhSYDJLc1JsuQujp0PqKCoS78iMmiTYBvncueX' }}
              className="absolute w-full h-full opacity-60"
              resizeMode="cover"
            />
            <View className="absolute inset-0 flex-row items-center justify-center">
              <View className="bg-white/90 dark:bg-slate-900/90 px-4 py-2 rounded-full shadow-lg flex-row items-center gap-2">
                <MaterialIcons name="location-on" size={20} color="#13ec37" />
                <Text className="text-xs font-display-bold text-slate-900">Meeting Street Garage</Text>
              </View>
            </View>
          </View>

          {/* Action Button */}
          <View className="mt-4 flex-col mb-10">
            <TouchableOpacity
              className="w-full bg-primary py-4 rounded-xl shadow-lg flex-row items-center justify-center gap-2"
              onPress={() => navigation.navigate('PaymentSuccess')}
            >
              <MaterialIcons name="stop-circle" size={24} color="#0f172a" />
              <Text className="text-slate-900 font-display-bold text-lg">End Parking Session</Text>
            </TouchableOpacity>

            <TouchableOpacity className="w-full mt-4 py-3 rounded-xl border border-primary/30 bg-primary/5 items-center justify-center">
              <Text className="text-primary font-display-bold text-base">Extend Time</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <BottomNav />
    </SafeAreaView>
  );
}