import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import BottomNav from '../components/BottomNav';

export default function ProfileSettingsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col">
      {/* Header */}
      <View className="flex-row items-center p-4 justify-between max-w-md mx-auto w-full sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 border-b border-slate-200 dark:border-slate-800">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            className="p-2 rounded-full"
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-lg font-display-bold tracking-tight text-slate-900 dark:text-slate-100">Profile Settings</Text>
        </View>
        <TouchableOpacity className="p-2 rounded-full relative">
          <MaterialIcons name="notifications" size={24} color="#0f172a" />
          <View className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary"></View>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 max-w-md mx-auto w-full pb-24">

        {/* Profile Hero */}
        <View className="flex-col items-center py-8 px-4">
          <View className="text-center flex-row items-center justify-center gap-1">
            <MaterialIcons name="verified" size={16} color="#13ec37" />
            <Text className="text-primary font-display-medium ml-1">Premium Member</Text>
          </View>
        </View>

        {/* Personal Info Section */}
        <View className="px-4 mb-6">
          <Text className="text-sm font-display-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 px-2 mb-3">Personal Information</Text>
          <View className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 flex-col">

            <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="person" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">Full Name</Text>
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">John Harrison</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="mail" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">Email Address</Text>
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">j.harrison@charleston.com</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="call" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">Phone Number</Text>
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">+1 (843) 555-0129</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

          </View>
        </View>

        {/* Vehicles Section */}
        <View className="px-4 mb-6">
          <View className="flex-row justify-between items-center mb-3 px-2">
            <Text className="text-sm font-display-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">My Vehicles</Text>
            <TouchableOpacity
              className="flex-row items-center gap-1"
              onPress={() => navigation.navigate('VehicleDetails')}
            >
              <MaterialIcons name="add-circle" size={16} color="#13ec37" />
              <Text className="text-primary text-sm font-display-bold ml-1">Add New</Text>
            </TouchableOpacity>
          </View>

          <View className="space-y-3 flex-col gap-3">
            <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex-row items-center gap-4 shadow-sm">
              <View className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <MaterialIcons name="directions-car" size={32} color="#475569" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="font-display-bold text-slate-900 dark:text-slate-100 text-base">Tesla Model 3</Text>
                <Text className="text-sm text-slate-500 font-display">SC • PARK-CHL</Text>
              </View>
              <View className="px-2 py-1 bg-primary/20 rounded">
                <Text className="text-primary text-[10px] font-display-bold uppercase">Primary</Text>
              </View>
              <MaterialIcons name="more-vert" size={24} color="#94a3b8" />
            </View>

            <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex-row items-center gap-4 shadow-sm opacity-70">
              <View className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <MaterialIcons name="directions-car" size={32} color="#475569" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="font-display-bold text-slate-900 dark:text-slate-100 text-base">Ford F-150</Text>
                <Text className="text-sm text-slate-500 font-display">SC • TRK-8821</Text>
              </View>
              <MaterialIcons name="more-vert" size={24} color="#94a3b8" />
            </View>
          </View>
        </View>

        {/* Payment Methods Section */}
        <View className="px-4 mb-6">
          <Text className="text-sm font-display-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 px-2 mb-3">Payment Methods</Text>
          <View className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 flex-col">

            <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="credit-card" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">Visa Ending in 4242</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">Expires 09/26</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-slate-100 dark:border-slate-800">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="account-balance-wallet" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">Apple Pay</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">Linked to Wallet</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4">
              <View className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MaterialIcons name="receipt-long" size={24} color="#13ec37" />
              </View>
              <View className="flex-1 flex-col">
                <Text className="font-display-medium text-slate-900 dark:text-slate-100 text-base">Billing History</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400 font-display">View all past receipts</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

          </View>
        </View>

        {/* Logout Button */}
        <View className="px-4 mt-8 mb-10">
          <TouchableOpacity
            className="w-full py-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 flex-row items-center justify-center gap-2"
            onPress={() => navigation.navigate('Welcome')}
          >
            <MaterialIcons name="logout" size={24} color="#ef4444" />
            <Text className="text-red-500 font-display-bold text-lg">Sign Out</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </SafeAreaView>
  );
}