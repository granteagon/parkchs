import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function BottomNav() {
  const navigation = useNavigation();
  const route = useRoute();

  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 px-6 pb-6 pt-3 z-20 flex-row justify-around items-center h-20">

      <TouchableOpacity
        className="flex-col items-center gap-1"
        onPress={() => navigation.navigate('SpaceEntry')}
      >
        <MaterialIcons
          name="local-parking"
          size={28}
          color={route.name === 'SpaceEntry' ? '#13ec37' : '#94a3b8'}
        />
        <Text className={`text-[10px] font-display-bold uppercase tracking-tighter ${route.name === 'SpaceEntry' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>Parking</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="flex-col items-center gap-1"
      >
        <MaterialIcons name="search" size={28} color="#94a3b8" />
        <Text className="text-[10px] font-display-bold uppercase tracking-tighter text-slate-400 dark:text-slate-500">Find</Text>
      </TouchableOpacity>

      {route.name === 'ActiveSession' ? (
         <TouchableOpacity
         className="flex-col items-center gap-1"
         onPress={() => navigation.navigate('ActiveSession')}
       >
         <MaterialIcons name="timer" size={28} color="#13ec37" />
         <Text className="text-[10px] font-display-bold uppercase tracking-tighter text-primary">Active</Text>
       </TouchableOpacity>
      ) : (
        <TouchableOpacity
          className="flex-col items-center gap-1"
        >
          <MaterialIcons name="history" size={28} color="#94a3b8" />
          <Text className="text-[10px] font-display-bold uppercase tracking-tighter text-slate-400 dark:text-slate-500">History</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        className="flex-col items-center gap-1"
        onPress={() => navigation.navigate('ProfileSettings')}
      >
        <MaterialIcons
          name="person"
          size={28}
          color={route.name === 'ProfileSettings' ? '#13ec37' : '#94a3b8'}
        />
        <Text className={`text-[10px] font-display-bold uppercase tracking-tighter ${route.name === 'ProfileSettings' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}>Profile</Text>
      </TouchableOpacity>

    </View>
  );
}