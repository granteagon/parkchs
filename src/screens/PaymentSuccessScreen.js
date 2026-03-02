import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function PaymentSuccessScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col items-center">
      <View className="flex-1 w-full max-w-md flex-col bg-background-light dark:bg-background-dark">
        {/* Header */}
        <View className="flex-row items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
          <View className="text-primary flex w-12 h-12 shrink-0 items-center justify-center">
            <MaterialIcons name="check-circle" size={32} color="#13ec37" />
          </View>
          <Text className="text-slate-900 dark:text-slate-100 text-lg font-display-bold leading-tight tracking-tight flex-1 text-center pr-12">
            Payment Success
          </Text>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-col px-4">
          {/* Hero Section */}
          <View className="flex-col items-center px-4 pt-12 pb-6 mb-4">
            <View className="bg-primary/20 p-6 rounded-full mb-6">
              <MaterialIcons name="check" size={64} color="#13ec37" />
            </View>
            <Text className="text-slate-900 dark:text-slate-100 tracking-tight text-[32px] font-display-bold leading-tight text-center pb-3">Thank You!</Text>
            <Text className="text-slate-600 dark:text-slate-400 text-base font-display text-center px-4">
              Your parking session has been successfully processed at ParkCharleston.
            </Text>
          </View>

          {/* Session Details Card */}
          <View className="mx-4 mb-6 p-6 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
            <Text className="text-slate-900 dark:text-slate-100 text-lg font-display-bold leading-tight tracking-tight pb-4">Session Summary</Text>

            <View className="space-y-4">
              <View className="flex-row justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="schedule" size={20} color="#64748b" />
                  <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal">Duration</Text>
                </View>
                <Text className="text-slate-900 dark:text-slate-100 text-base font-display-semibold">1h 45m</Text>
              </View>

              <View className="flex-row justify-between items-center py-2 border-b border-slate-100 dark:border-slate-700 mt-2">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="location-on" size={20} color="#64748b" />
                  <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal">Zone</Text>
                </View>
                <Text className="text-slate-900 dark:text-slate-100 text-base font-display-semibold">Zone 421 - King St</Text>
              </View>

              <View className="flex-row justify-between items-center py-2 mt-2">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="payments" size={20} color="#64748b" />
                  <Text className="text-slate-500 dark:text-slate-400 text-sm font-display leading-normal">Total Paid</Text>
                </View>
                <Text className="text-primary text-xl font-display-bold">$4.50</Text>
              </View>
            </View>
          </View>

          {/* Map Placeholder (Small) */}
          <View className="mx-4 mb-8 rounded-xl overflow-hidden h-32 relative group">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfImboNUXm8dhdsu6cEYixOYjp-JJfTNL16bSgnEQKv87WAahxidUneDJJtAVDvQhpAUkeLeMhOB_fbfDyuOlDb-lPE3JDtlcQ5AH70byzW8YdA2OqZv0aa7vIZCB8U8zdjjLX6VrAhwZ2a7hdcSzgup03IHu33Rv_hB6EE_wdhjPxc0oiNjn7BNG3sWeAnAaO4fnBEkNhoFfrBLmzoHj0mJfeFPBaYzilVBQU-K_Bkw7PjCEx_j1wTbOywC_tRjuTJhGv9XXboJXE' }}
              className="absolute w-full h-full opacity-50 grayscale"
              resizeMode="cover"
            />
            {/* Note: React Native does not have a native gradient to transparent easily without expo-linear-gradient,
                so using a simple dark overlay instead to ensure text readability */}
            <View className="absolute inset-0 bg-background-light/40 dark:bg-background-dark/40"></View>
            <View className="absolute bottom-3 left-4 flex-row items-center gap-2">
              <MaterialIcons name="near-me" size={16} color="#13ec37" />
              <Text className="text-xs font-display-medium text-slate-800 dark:text-slate-400">Transaction ID: #PC-88291</Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer / Action */}
        <View className="mt-auto p-4 pb-10">
          <TouchableOpacity
            className="w-full bg-primary py-4 rounded-xl shadow-lg flex-row items-center justify-center gap-2"
            onPress={() => navigation.navigate('ProfileSettings')}
          >
            <Text className="text-slate-900 font-display-bold text-lg">Done</Text>
            <MaterialIcons name="arrow-forward" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-center text-xs text-slate-400 dark:text-slate-600 mt-4 font-display">A receipt has been sent to your email.</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}