import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function VehicleDetailsScreen() {
  const navigation = useNavigation();

  // Simple state for select mocks
  const [make, setMake] = useState('');
  const [color, setColor] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 max-w-[480px] mx-auto w-full">

          {/* Top Navigation */}
          <View className="flex-row items-center p-4 pb-2 justify-between">
            <TouchableOpacity
              className="flex w-12 h-12 shrink-0 items-center justify-start cursor-pointer"
              onPress={() => navigation.goBack()}
            >
              <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
            </TouchableOpacity>
            <Text className="text-lg font-display-bold leading-tight tracking-tight flex-1 text-center pr-12 text-slate-900 dark:text-slate-100">
              Vehicle Details
            </Text>
          </View>

          {/* Header Section */}
          <View className="px-4 pt-6 pb-2">
            <Text className="tracking-tight text-3xl font-display-extrabold leading-tight text-slate-900 dark:text-slate-100">Add Vehicle</Text>
            <Text className="text-slate-600 dark:text-slate-400 text-base font-display leading-normal mt-2">
              Enter your vehicle information for easy parking payments and identification.
            </Text>
          </View>

          {/* Form Content */}
          <View className="flex-col gap-5 px-4 py-6">

            {/* License Plate */}
            <View className="flex-col w-full mb-4">
              <Text className="text-slate-800 dark:text-slate-200 text-sm font-display-semibold leading-normal pb-2">License Plate Number</Text>
              <TextInput
                className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 focus:border-primary px-4 text-base font-display placeholder:text-slate-400"
                placeholder="ABC-1234"
              />
            </View>

            {/* Vehicle Make */}
            <View className="flex-col w-full mb-4">
              <Text className="text-slate-800 dark:text-slate-200 text-sm font-display-semibold leading-normal pb-2">Vehicle Make</Text>
              <View className="relative">
                {/* Note: React Native does not have a native select element like HTML, using a mock TextInput to represent the dropdown */}
                <TextInput
                  className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 focus:border-primary px-4 pr-10 text-base font-display placeholder:text-slate-900 dark:placeholder:text-slate-100"
                  placeholder="Select Make"
                  editable={false}
                  value={make}
                />
                <View className="absolute right-3 top-4">
                  <MaterialIcons name="expand-more" size={24} color="#94a3b8" />
                </View>
              </View>
            </View>

            {/* Vehicle Model */}
            <View className="flex-col w-full mb-4">
              <Text className="text-slate-800 dark:text-slate-200 text-sm font-display-semibold leading-normal pb-2">Vehicle Model</Text>
              <TextInput
                className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 focus:border-primary px-4 text-base font-display placeholder:text-slate-400"
                placeholder="e.g. Camry or F-150"
              />
            </View>

            {/* Vehicle Color */}
            <View className="flex-col w-full mb-4">
              <Text className="text-slate-800 dark:text-slate-200 text-sm font-display-semibold leading-normal pb-2">Vehicle Color</Text>
              <View className="relative">
                <TextInput
                  className="flex w-full rounded-xl text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-14 focus:border-primary px-4 pr-10 text-base font-display placeholder:text-slate-900 dark:placeholder:text-slate-100"
                  placeholder="Select Color"
                  editable={false}
                  value={color}
                />
                <View className="absolute right-3 top-4">
                  <MaterialIcons name="palette" size={24} color="#94a3b8" />
                </View>
              </View>
            </View>
          </View>

          {/* Visual Decorative Element */}
          <View className="px-4 py-4 mt-auto">
            <View className="w-full h-32 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30 flex-col">
              <MaterialIcons name="directions-car" size={48} color="#13ec37" />
              <Text className="text-xs font-display-bold uppercase tracking-widest mt-2 opacity-60 text-primary">Vehicle Card Preview</Text>
            </View>
          </View>

          {/* Footer Action Button */}
          <View className="p-4 mt-4 mb-8">
            <TouchableOpacity
              className="flex-row w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-4 bg-primary"
              onPress={() => navigation.goBack()}
            >
              <MaterialIcons name="save" size={24} color="#0f172a" className="mr-2" />
              <Text className="text-slate-900 text-base font-display-bold leading-normal tracking-tight ml-2">Save Vehicle</Text>
            </TouchableOpacity>
            <Text className="text-center text-xs text-slate-500 mt-4 font-display">
              By adding this vehicle, you agree to the Terms of Service
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}