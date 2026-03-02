import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Switch, Image } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function BillingSetupScreen() {
  const navigation = useNavigation();
  const [paymentType, setPaymentType] = useState('credit'); // 'credit' or 'debit'
  const [saveCard, setSaveCard] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 flex-col">
      <View className="flex-1 max-w-md mx-auto w-full flex-col">
        {/* Header */}
        <View className="flex-row items-center p-4 pb-2 justify-between">
          <TouchableOpacity
            className="flex w-12 h-12 shrink-0 items-center justify-center cursor-pointer"
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-slate-900 dark:text-slate-100 text-lg font-display-bold leading-tight tracking-tight flex-1 text-center pr-12">
            Billing Setup
          </Text>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-4">
          <View className="mb-8">
            <Text className="text-2xl font-display-bold mb-2 text-slate-900">ParkCharleston</Text>
            <Text className="text-slate-600 dark:text-slate-400 text-sm font-display">Add a payment method to start parking effortlessly in Charleston.</Text>
          </View>

          {/* Fast Checkout Options */}
          <View className="flex-col gap-3 mb-8">
            <TouchableOpacity className="flex-row items-center justify-center gap-2 w-full h-14 rounded-xl bg-slate-900 mb-3">
              <MaterialCommunityIcons name="apple" size={24} color="#ffffff" />
              <Text className="text-white font-display-semibold">Apple Pay</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-center gap-2 w-full h-14 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC25p89R1j7L612S_lBRbLbVmP8zND6-rZ2FAEHkDqB5OBsU5iBS3-2DvHlrM91Du2RpJ0YCzZlYxywC2PezC0lpgpzrAvrgWqPilQPL9vmnk5oUVe9k-iw3IB8KHLQBLy6GCNI_PxZ-T2tq4z_rSqqWWFYuJjoMlIMJ4QJ5hsVI_C9TMnkIb0bdnymgk7ZvfUnUYBlkmuP0eK02ymORR1GkS9GOCDT9a4xrjd7XHdYLLgNcwjtFPdGkdrx7PQchzGsz8-nXhMUgdPl' }}
                className="h-5 w-5 mr-1"
                resizeMode="contain"
              />
              <Text className="text-slate-900 font-display-semibold">Google Pay</Text>
            </TouchableOpacity>
          </View>

          <View className="relative flex-row items-center py-4 mb-4 justify-center">
            <View className="flex-grow border-t border-slate-200 dark:border-slate-800"></View>
            <Text className="mx-4 text-slate-400 text-xs font-display-medium uppercase tracking-widest">Or pay with card</Text>
            <View className="flex-grow border-t border-slate-200 dark:border-slate-800"></View>
          </View>

          {/* Form */}
          <View className="space-y-6 flex-1 flex-col">

            {/* Payment Method Toggle */}
            <View className="flex-row mb-6">
              <View className="flex-row h-12 flex-1 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/5 p-1">
                <TouchableOpacity
                  className={`flex-1 items-center justify-center h-full rounded-lg ${paymentType === 'credit' ? 'bg-white shadow-sm' : ''}`}
                  onPress={() => setPaymentType('credit')}
                >
                  <Text className={`font-display-semibold text-sm ${paymentType === 'credit' ? 'text-primary' : 'text-slate-600'}`}>Credit Card</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className={`flex-1 items-center justify-center h-full rounded-lg ${paymentType === 'debit' ? 'bg-white shadow-sm' : ''}`}
                  onPress={() => setPaymentType('debit')}
                >
                  <Text className={`font-display-semibold text-sm ${paymentType === 'debit' ? 'text-primary' : 'text-slate-600'}`}>Debit Card</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Card Number */}
            <View className="flex-col gap-2 mb-4">
              <Text className="text-sm font-display-semibold text-slate-700 dark:text-slate-300 mb-2">Card Number</Text>
              <View className="relative flex-row items-center border border-slate-200 rounded-xl bg-white focus:border-primary">
                <TextInput
                  className="flex-1 h-14 px-4 text-base font-display text-slate-900 placeholder:text-slate-400"
                  placeholder="0000 0000 0000 0000"
                  keyboardType="numeric"
                />
                <View className="absolute right-4">
                  <MaterialIcons name="credit-card" size={24} color="#94a3b8" />
                </View>
              </View>
            </View>

            {/* Expiry & CVV */}
            <View className="flex-row gap-4 mb-4">
              <View className="flex-col gap-2 flex-1">
                <Text className="text-sm font-display-semibold text-slate-700 dark:text-slate-300 mb-2">Expiry Date</Text>
                <TextInput
                  className="w-full h-14 rounded-xl bg-white border border-slate-200 px-4 text-base font-display text-slate-900 placeholder:text-slate-400"
                  placeholder="MM/YY"
                />
              </View>
              <View className="flex-col gap-2 flex-1">
                <Text className="text-sm font-display-semibold text-slate-700 dark:text-slate-300 mb-2">CVV</Text>
                <View className="relative flex-row items-center border border-slate-200 rounded-xl bg-white">
                  <TextInput
                    className="flex-1 h-14 px-4 text-base font-display text-slate-900 placeholder:text-slate-400"
                    placeholder="123"
                    secureTextEntry
                    keyboardType="numeric"
                  />
                  <View className="absolute right-4">
                    <MaterialIcons name="help-outline" size={24} color="#94a3b8" />
                  </View>
                </View>
              </View>
            </View>

            {/* Remember Me */}
            <View className="flex-row items-center gap-3 py-2 mt-4">
              <Switch
                value={saveCard}
                onValueChange={setSaveCard}
                trackColor={{ false: "#cbd5e1", true: "#13ec37" }}
                thumbColor="#ffffff"
              />
              <Text className="text-sm text-slate-600 dark:text-slate-400 font-display">Save card for future parking sessions</Text>
            </View>

          </View>
        </ScrollView>

        {/* Footer Action */}
        <View className="mt-auto p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pb-10">
          <TouchableOpacity
            className="w-full bg-primary py-4 rounded-xl shadow-lg flex-row items-center justify-center gap-2"
            onPress={() => navigation.navigate('ActiveSession')}
          >
            <Text className="text-slate-900 font-display-bold text-lg">Save & Continue</Text>
            <MaterialIcons name="arrow-forward" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-center text-xs text-slate-400 mt-4 px-4 leading-relaxed font-display">
            By adding a payment method, you agree to our Terms of Service and Privacy Policy. Your data is encrypted and secure.
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}