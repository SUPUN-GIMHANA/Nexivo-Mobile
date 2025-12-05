import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Svg, { Circle, Path, Polyline } from 'react-native-svg';

// Custom SVG Icons (use react-native-svg components)
const Search = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx={11} cy={11} r={8} />
    <Path d="m21 21-4.35-4.35" />
  </Svg>
);

const ChevronLeft = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Polyline points="15 18 9 12 15 6" />
  </Svg>
);

interface LostProfitsPageProps {
  onBack: () => void;
}

export default function LostProfitsPage({ onBack }: LostProfitsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const transactions = [
    {
      date: 'Today',
      items: [
        { id: 1, name: 'Project A', type: 'Profit', amount: 1500.00 },
        { id: 2, name: 'Project B', type: 'Loss', amount: 500.00 },
        { id: 3, name: 'Project C', type: 'Profit', amount: 1500.00 }
      ]
    },
    {
      date: 'Yesterday',
      items: [
        { id: 4, name: 'Project A', type: 'Profit', amount: 1500.00 },
        { id: 5, name: 'Project B', type: 'Loss', amount: 500.00 },
        { id: 6, name: 'Project C', type: 'Profit', amount: 1500.00 }
      ]
    },
    {
      date: '06 November',
      items: []
    }
  ];

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-gray-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        <View className="flex-row items-center max-w-md px-4 py-4 mx-auto">
          <TouchableOpacity className="mr-4" onPress={onBack}>
            <ChevronLeft />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Lost & Profits</Text>
        </View>
      </View>

      {/* Search Section */}
      <View className="w-full max-w-md px-4 py-4 mx-auto">
        <View className="flex-row gap-2">
          <View className="relative flex-1">
            <TextInput
              placeholder="Search Lost & Profit"
              value={searchQuery}
              onChangeText={(text) => setSearchQuery(text)}
              className="w-full py-3 pl-4 pr-10 bg-white border border-gray-200 rounded-lg"
            />
            <View className="absolute text-gray-400 transform -translate-y-1/2 right-3 top-1/2">
              <Search />
            </View>
          </View>
          <TouchableOpacity className="px-6 py-3 font-medium text-white bg-blue-700 rounded-lg">
            <Text className="text-white">Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Transactions List */}
      <View className="w-full max-w-md px-4 pb-6 mx-auto">
        {transactions.map((section, idx) => (
          <View key={idx} className="mb-6">
            <Text className="mb-3 text-sm font-medium text-center text-gray-400">
              {section.date}
            </Text>
            <View className="space-y-3">
              {section.items.map((item) => (
                <View
                  key={item.id}
                  className="flex-row items-center justify-between p-4 bg-white rounded-lg shadow-sm"
                >
                  <View className="flex-row items-center gap-3">
                    <View className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500">
                      <View className="w-6 h-6 transform bg-white rounded rotate-12" />
                    </View>
                    <View>
                      <Text className="font-semibold text-gray-900">{item.name}</Text>
                      <Text className="text-xs text-gray-400">{item.type}</Text>
                    </View>
                  </View>
                  <Text className={`font-semibold ${
                    item.type === 'Profit' ? 'text-blue-600' : 'text-red-500'
                  }`}>
                    {item.type === 'Profit' ? '+' : '-'}LKR {item.amount.toFixed(2)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}