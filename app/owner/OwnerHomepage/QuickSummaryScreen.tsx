import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import Svg, { Circle } from 'react-native-svg';

interface QuickSummaryScreenProps {
  onBack: () => void;
}

export default function QuickSummaryScreen({ onBack }: QuickSummaryScreenProps) {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Completed', 'Ongoing', 'Pending'];

  const projects = [
    {
      id: 1,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
      investors: '150 Investors',
      price: 'LKR 8,000,000',
      percentage: 39,
      status: 'ongoing'
    },
    {
      id: 2,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop',
      investors: 'Pending',
      price: 'LKR 8,000,000',
      percentage: 0,
      status: 'pending'
    },
    {
      id: 3,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
      investors: '150 Investors',
      price: 'LKR 8,000,000',
      percentage: 39,
      status: 'ongoing'
    },
    {
      id: 4,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop',
      investors: '150 Investors',
      price: 'LKR 8,000,000',
      percentage: 39,
      status: 'ongoing'
    }
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <TouchableOpacity 
            onPress={onBack}
            style={{ position: 'absolute', left: 0, padding: 8 }}
          >
            <ArrowLeft size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>Quick Summary</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
        {/* Donut Chart */}
        <View style={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 24, alignItems: 'center' }}>
          <View style={{ position: 'relative', width: 180, height: 180 }}>
            <Svg width="180" height="180" viewBox="0 0 180 180">
              {/* Background circle */}
              <Circle
                cx="90"
                cy="90"
                r="70"
                stroke="#e5e7eb"
                strokeWidth="20"
                fill="none"
              />
              
              {/* Total Projects - Dark Blue (50%) */}
              <Circle
                cx="90"
                cy="90"
                r="70"
                stroke="#1e3a8a"
                strokeWidth="20"
                fill="none"
                strokeDasharray="220 440"
                strokeDashoffset="0"
                rotation="-90"
                origin="90, 90"
              />
              
              {/* Completed Projects - Light Blue (25%) */}
              <Circle
                cx="90"
                cy="90"
                r="70"
                stroke="#93c5fd"
                strokeWidth="20"
                fill="none"
                strokeDasharray="110 440"
                strokeDashoffset="-220"
                rotation="-90"
                origin="90, 90"
              />
              
              {/* Ongoing Projects - Medium Blue (16.67%) */}
              <Circle
                cx="90"
                cy="90"
                r="70"
                stroke="#60a5fa"
                strokeWidth="20"
                fill="none"
                strokeDasharray="73.3 440"
                strokeDashoffset="-330"
                rotation="-90"
                origin="90, 90"
              />
              
              {/* Pending Projects - Lightest Blue (8.33%) */}
              <Circle
                cx="90"
                cy="90"
                r="70"
                stroke="#dbeafe"
                strokeWidth="20"
                fill="none"
                strokeDasharray="36.7 440"
                strokeDashoffset="-403.3"
                rotation="-90"
                origin="90, 90"
              />
            </Svg>
          </View>
        </View>

        {/* Legend */}
        <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#1e3a8a', marginRight: 8 }} />
              <Text style={{ fontSize: 13, color: '#6b7280', flex: 1 }}>Total Projects</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>12</Text>
            </View>
            <View style={{ width: 24 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#60a5fa', marginRight: 8 }} />
              <Text style={{ fontSize: 13, color: '#6b7280', flex: 1 }}>Ongoing Projects</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>4</Text>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#93c5fd', marginRight: 8 }} />
              <Text style={{ fontSize: 13, color: '#6b7280', flex: 1 }}>Completed Projects</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>6</Text>
            </View>
            <View style={{ width: 24 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#dbeafe', marginRight: 8 }} />
              <Text style={{ fontSize: 13, color: '#6b7280', flex: 1 }}>Pending Projects</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>2</Text>
            </View>
          </View>
        </View>

        {/* My Projects Section */}
        <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 16 }}>My Projects</Text>
          
          {/* Tabs */}
          <View style={{ flexDirection: 'row', marginBottom: 20, gap: 8 }}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: activeTab === tab ? '#1e3a8a' : 'white',
                  borderWidth: activeTab === tab ? 0 : 1,
                  borderColor: '#e5e7eb'
                }}
              >
                <Text style={{
                  fontSize: 13,
                  fontWeight: '600',
                  color: activeTab === tab ? 'white' : '#6b7280'
                }}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Project Cards */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {projects.map((project) => (
              <TouchableOpacity
                key={project.id}
                style={{ 
                  overflow: 'hidden', 
                  backgroundColor: 'white', 
                  borderRadius: 16, 
                  marginBottom: 16,
                  width: '48%',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3
                }}
              >
                <View style={{ position: 'relative' }}>
                  <Image
                    source={{ uri: project.image }}
                    style={{ width: '100%', height: 100, borderRadius: 16 }}
                    resizeMode="cover"
                  />
                  {/* Percentage Badge */}
                  <View style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    backgroundColor: '#1e3a8a',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderTopRightRadius: 16,
                    borderBottomLeftRadius: 8
                  }}>
                    <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>
                      {project.percentage}%
                    </Text>
                  </View>
                </View>
                <View style={{ padding: 12 }}>
                  <Text 
                    style={{ 
                      fontSize: 11, 
                      fontWeight: '600', 
                      color: '#111827',
                      marginBottom: 8,
                      lineHeight: 15
                    }}
                    numberOfLines={2}
                  >
                    {project.title}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                      <Image 
                        source={project.status === 'pending' 
                          ? require('../../../assets/icons/pending Investors.png')
                          : require('../../../assets/icons/current Investors.png')
                        }
                        style={{ width: 12, height: 12, marginRight: 4 }}
                        resizeMode="contain"
                      />
                      <Text style={{ fontSize: 9, fontWeight: '500', color: '#6b7280' }} numberOfLines={1}>{project.investors}</Text>
                    </View>
                    <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#111827' }}>
                      {project.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
