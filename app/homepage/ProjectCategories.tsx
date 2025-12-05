import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ProjectCategories() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      id: 1,
      title: 'Business & Startup',
      projects: 8,
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    },
    {
      id: 2,
      title: 'Real Estate Investment',
      projects: 5,
      image: 'https://images.unsplash.com/photo-1486406886936-63d696f4e3aa?w=800&q=80',
    },
    {
      id: 3,
      title: 'Agriculture',
      projects: 9,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    },
    {
      id: 4,
      title: 'Creative & Product Development',
      projects: 6,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
    {
      id: 5,
      title: 'Community & Social Impact',
      projects: 8,
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
    },
    {
      id: 6,
      title: 'Financial Products / Alternative Investment',
      projects: 4,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      id: 7,
      title: 'Specialty / Niche Investment',
      projects: 8,
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    }
  ];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="px-4 py-4 bg-white border-b border-gray-200">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center gap-3">
            <View className="items-center justify-center w-10 h-10 bg-gray-300 rounded-full">
              <Feather name="user" size={24} color="#4B5563" />
            </View>
            <View>
              <Text className="text-base font-semibold text-gray-900">Supun Gimhana</Text>
              <Text className="text-xs text-gray-500">Founder & Chairman at Real Wave</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Feather name="bell" size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row gap-2">
          <View className="relative flex-1">
            <TextInput
              placeholder="Search Category"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-full text-sm bg-white"
              placeholderTextColor="#9CA3AF"
            />
            <View className="absolute -translate-y-1/2 right-4 top-1/2">
              <Feather name="search" size={20} color="#9CA3AF" />
            </View>
          </View>
          <TouchableOpacity className="px-6 py-2.5 bg-blue-700 rounded-full">
            <Text className="text-sm font-medium text-white">Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories Grid */}
      <ScrollView className="flex-1 px-4 py-6">
        <View className="space-y-4">
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              className="w-full h-32 overflow-hidden rounded-2xl"
              activeOpacity={0.95}
            >
              <ImageBackground
                source={{ uri: category.image }}
                className="w-full h-full"
                imageStyle={{ borderRadius: 16 }}
              >
                {/* Dark Overlay */}
                <View className="absolute inset-0 bg-black/40 rounded-2xl" />
                
                {/* Content */}
                <View className="flex-col justify-end h-full p-5">
                  <Text className="mb-1 text-lg font-semibold text-white">
                    {category.title}
                  </Text>
                  <Text className="text-sm text-white/90">
                    {category.projects} Projects
                  </Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}