// app/projectListing/ProjectListingPage.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Bell, Search, Bookmark } from 'lucide-react-native';

export default function ProjectListingPage({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      description: 'As one step toward the 5G convergence phase toward LTE. If you\'re thinking about getting started with web design, we\'re looking.',
      rating: 4.8,
      amount: 'LKR 8,000,000',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      category: 'Agriculture'
    },
    {
      id: 2,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      description: 'As one step toward the 5G convergence phase toward LTE. If you\'re thinking about getting started with web design, we\'re looking.',
      rating: 4.8,
      amount: 'LKR 8,000,000',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      category: 'Agriculture'
    },
    {
      id: 3,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      description: 'As one step toward the 5G convergence phase toward LTE. If you\'re thinking about getting started with web design, we\'re looking.',
      rating: 4.8,
      amount: 'LKR 8,000,000',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      category: 'Real Estate'
    }
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={onBack} style={{ marginRight: 12 }}>
              <View style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 20 }}>←</Text>
              </View>
            </TouchableOpacity>
            <View style={{ width: 40, height: 40, marginRight: 12, backgroundColor: '#d1d5db', borderRadius: 20 }}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }}
                style={{ width: 40, height: 40, borderRadius: 20 }}
              />
            </View>
            <View>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#111827' }}>Supun Gimhana</Text>
              <Text style={{ fontSize: 12, color: '#6b7280' }}>Founder & chairman at Real Wave</Text>
            </View>
          </View>
          <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
            <Bell size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 3, paddingVertical: 12, backgroundColor: '#f3f4f6', borderRadius: 32, marginRight: 10 }}>
            <TextInput
              placeholder="Search Project"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{ flex: 1, fontSize: 16, color: '#111827', paddingHorizontal: 16 }}
            />
            <Search size={20} color="#6B7280" style={{ marginRight: 16 }} />
          </View>
          <TouchableOpacity style={{ flex: 1, backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 12, borderRadius: 50, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Projects List */}
      <ScrollView style={{ flex: 1 }}>
        <View style={{ padding: 16 }}>
          {projects.map((project) => (
            <View
              key={project.id}
              style={{
                backgroundColor: 'white',
                borderRadius: 24,
                marginBottom: 16,
                overflow: 'hidden',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              {/* Project Image */}
              <View style={{ position: 'relative', height: 192 }}>
                <Image
                  source={{ uri: project.image }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
                {/* Bookmark Button */}
                <TouchableOpacity 
                  style={{
                    position: 'absolute',
                    bottom: 16,
                    right: 16,
                    width: 48,
                    height: 48,
                    backgroundColor: 'white',
                    borderRadius: 24,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                  }}
                >
                  <Bookmark size={24} color="#10b981" />
                </TouchableOpacity>
              </View>

              {/* Project Details */}
              <View style={{ padding: 20 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 8 }}>
                  {project.title}
                </Text>
                <Text 
                  style={{ 
                    fontSize: 14, 
                    color: '#6b7280', 
                    marginBottom: 16,
                    lineHeight: 20,
                  }}
                  numberOfLines={2}
                >
                  {project.description}
                </Text>

                {/* Rating and Amount */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ color: '#f59e0b', fontSize: 18, marginRight: 4 }}>★</Text>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>
                      {project.rating}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
                    {project.amount}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}