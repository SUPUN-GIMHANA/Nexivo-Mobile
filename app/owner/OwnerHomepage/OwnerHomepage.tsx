import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Search } from 'lucide-react-native';
import Profile from '../../../components/profile';
import BottomNavigationBar from '../OwnerNavigationBar/NavigationBar';
import ProfileScreen from 'app/profile/ProfileScreen';
import HistoryScreen from 'app/history/HistoryScreen';
import WalletScreen from 'app/wallet/WalletScreen';
import ProjectListingPage from '../../homepage/ProjectListingPage';
import QuickSummaryScreen from './QuickSummaryScreen';
import Svg, { Circle, Path } from 'react-native-svg';


export default function InvestmentApp() {
  const [activeTab, setActiveTab] = useState('All');
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile' | 'projects' | 'add'>('home');
  const [currentScreen, setCurrentScreen] = useState<'home' | 'projectListing' | 'quickSummary'>('home');

  const handleSetBottomNavActiveTab = (tab: 'home' | 'wallet' | 'history' | 'profile' | 'projects' | 'add') => {
    setBottomNavActiveTab(tab);
    if (currentScreen !== 'home') setCurrentScreen('home');
  };

  const featuredPosts = [
    {
      id: 1,
      title: 'GreenGrow Agri Farm',
      description: 'Sustainable organic vegetable cultivation using drip irrigation\nand solar-powered greenhouses',
      amount: 'LKR 8,000,000',
      duration: 'Jan 2025 - Dec 2026',
      location: 'Matale, Sri Lanka',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
      bgColor: '#3b82f6'
    },
    {
      id: 2,
      title: 'Urban Tech Hub',
      description: 'Co-working space and startup incubator in the heart of Colombo\nwith modern facilities',
      amount: 'LKR 12,500,000',
      duration: 'Mar 2025 - Feb 2027',
      location: 'Colombo 03, Sri Lanka',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
      bgColor: '#8b5cf6'
    },
    {
      id: 3,
      title: 'Seaside Villa Resort',
      description: 'Luxury beachfront property development with 20 premium villas\nand resort amenities',
      amount: 'LKR 45,000,000',
      duration: 'Feb 2025 - Jan 2028',
      location: 'Bentota, Sri Lanka',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
      bgColor: '#06b6d4'
    },
    {
      id: 4,
      title: 'Solar Energy Farm',
      description: 'Large-scale solar panel installation project providing clean energy\nto 5,000+ homes',
      amount: 'LKR 25,000,000',
      duration: 'Apr 2025 - Dec 2026',
      location: 'Hambantota, Sri Lanka',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop',
      bgColor: '#f59e0b'
    },
    {
      id: 5,
      title: 'Organic Tea Plantation',
      description: 'Premium Ceylon tea cultivation with eco-friendly practices\nand direct export opportunities',
      amount: 'LKR 15,000,000',
      duration: 'May 2025 - Apr 2027',
      location: 'Nuwara Eliya, Sri Lanka',
      image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop',
      bgColor: '#10b981'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPostIndex((prevIndex) => (prevIndex + 1) % featuredPosts.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentPost = featuredPosts[currentPostIndex];

  const overlayColors = [
    'rgba(16,185,129,0.95)',
    'rgba(250,204,21,0.9)',
    'rgba(96,165,250,0.9)',
    'rgba(210,180,140,0.9)',
    'rgba(6,182,212,0.9)'
  ];
  const overlayColor = overlayColors[currentPostIndex % overlayColors.length];

  const investments = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=400&fit=crop',
      percentage: 38
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=400&fit=crop',
      percentage: 38
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=400&fit=crop',
      percentage: 38
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&h=400&fit=crop',
      percentage: 38
    }
  ];

  const tabs = ['All', 'Top Invest', 'Latest', 'Recommended', 'Nearby'];

  const renderScreenContent = () => {
    if (currentScreen === 'projectListing') {
      return <ProjectListingPage onBack={() => setCurrentScreen('home')} />;
    }
    if (currentScreen === 'quickSummary') {
      return <QuickSummaryScreen onBack={() => setCurrentScreen('home')} />;
    }

    switch (bottomNavActiveTab) {
      case 'home':
        return (
          <ScrollView style={{ flex: 1 }}>
            {/* Header */}
            <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
              <View style={{ marginBottom: 24 }}>
                <Profile onBellPress={() => {}} />
              </View>

              {/* Search Bar */}
              <View style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 3, paddingVertical: 8, backgroundColor: '#f3f4f6', borderRadius: 32, marginRight: 10 }}>
                    <TextInput
                      placeholder=""
                      placeholderTextColor="#9CA3AF"
                      style={{ flex: 1, fontSize: 16, color: '#111827', paddingHorizontal: 16 }}
                    />
                    <Search size={20} color="#6B7280" style={{ marginRight: 16 }} />
                  </View>
                  <TouchableOpacity style={{ flex: 1, backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Search</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Featured Card */}
            <View style={{ paddingHorizontal: 24, marginTop: 8 }}>
              <View style={{ overflow: 'hidden', borderRadius: 20, height: 160 }}>
                <ImageBackground
                  source={{ uri: currentPost.image }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                >
                  <LinearGradient
                    colors={[overlayColor, 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ flex: 1 }}
                  >
                    <View style={{ padding: 16, height: '100%', justifyContent: 'space-between' }}>
                      <View>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 4 }}>
                          {currentPost.title}
                        </Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.95, lineHeight: 16, marginBottom: 16 }} numberOfLines={2}>
                          {currentPost.description}
                        </Text>
                      </View>

                      <View style={{ gap: 2 }}>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.95, fontWeight: '500' }}>
                          {currentPost.amount}
                        </Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.9 }}>{currentPost.duration}</Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.9 }}>{currentPost.location}</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </ImageBackground>
              </View>

              {/* Indicators */}
              <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10, marginBottom: 16 }}>
                {featuredPosts.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setCurrentPostIndex(index)}
                    style={{
                      width: currentPostIndex === index ? 20 : 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: currentPostIndex === index ? '#2563eb' : '#d1d5db',
                      marginHorizontal: 3
                    }}
                  />
                ))}
              </View>
            </View>

            {/* QUICK SUMMARY SECTION */}
            <View style={{ paddingHorizontal: 24, paddingBottom: 24, marginTop: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}> Quick Summary</Text>

                {/* SEE ALL BUTTON */}
                <TouchableOpacity
                  onPress={() => setCurrentScreen('quickSummary')}
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                  <Text style={{ marginRight: 4, fontWeight: '600', color: '#2563eb' }}>
                    See All
                  </Text>
                  <Text style={{ color: '#2563eb' }}>→</Text>
                </TouchableOpacity>
              </View>

              {/* Summary Card */}
              <View style={{
                backgroundColor: 'white',
                borderRadius: 15,
                padding: 15,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 8,
                elevation: 2
              }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                  {/* Left Side Stats */}
                  <View style={{ flex: 1 }}>

                    {/* Total */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#1e3a8a', marginRight: 12 }} />
                      <Text style={{ fontSize: 14, color: '#4b5563', flex: 1 }}>Total Projects</Text>
                      <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#111827' }}>12</Text>
                    </View>

                    {/* Completed */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#3b82f6', marginRight: 12 }} />
                      <Text style={{ fontSize: 14, color: '#4b5563', flex: 1 }}>Completed Projects</Text>
                      <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#111827' }}>6</Text>
                    </View>

                    {/* Ongoing */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#93c5fd', marginRight: 12 }} />
                      <Text style={{ fontSize: 14, color: '#4b5563', flex: 1 }}>Ongoing Projects</Text>
                      <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#111827' }}>4</Text>
                    </View>

                    {/* Pending */}
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#dbeafe', marginRight: 12 }} />
                      <Text style={{ fontSize: 14, color: '#4b5563', flex: 1 }}>Pending Projects</Text>
                      <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#111827' }}>2</Text>
                    </View>

                  </View>

                  {/* DONUT CHART */}
                  <View style={{ width: 140, height: 140, marginLeft: 24 }}>
                    <Svg width="140" height="140" viewBox="0 0 140 140">

                      <Circle cx="70" cy="70" r="50" fill="white" />

                      <Path d="M 70 20 A 50 50 0 0 1 113.3 38.35 L 70 70 Z" fill="#dbeafe" />
                      <Path d="M 113.3 38.35 A 50 50 0 0 1 70 120 L 70 70 Z" fill="#93c5fd" />
                      <Path d="M 70 120 A 50 50 0 0 1 26.7 101.65 L 70 70 Z" fill="#3b82f6" />
                      <Path d="M 26.7 101.65 A 50 50 0 0 1 70 20 L 70 70 Z" fill="#1e3a8a" />

                      <Circle cx="70" cy="70" r="35" fill="white" />
                    </Svg>
                  </View>

                </View>
              </View>
            </View>
            


            {/* For You Section */}
            <View style={{ paddingHorizontal: 24, paddingBottom: 24, marginTop: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>My Projects</Text>

                <TouchableOpacity 
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => setCurrentScreen('projectListing')}
                >
                  <Text style={{ marginRight: 4, fontWeight: '600', color: '#2563eb' }}>See All</Text>
                  <Text style={{ color: '#2563eb' }}>→</Text>
                </TouchableOpacity>
              </View>

              {/* Tabs */}
              <View style={{ flexDirection: 'row', marginBottom: 24, gap: 6, justifyContent: 'space-between' }}>
                {tabs.map((tab) => (
                  <TouchableOpacity
                    key={tab}
                    onPress={() => setActiveTab(tab)}
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 6,
                      borderRadius: 9999,
                      backgroundColor: activeTab === tab ? '#112486' : 'white',
                      borderWidth: activeTab === tab ? 0 : 1,
                      borderColor: '#e5e7eb'
                    }}
                  >
                    <Text style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: activeTab === tab ? 'white' : '#374151'
                    }}>
                      {tab}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Investment Cards */}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                {investments.map((investment) => (
                  <TouchableOpacity
                    key={investment.id}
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
                        source={{ uri: investment.image }}
                        style={{ width: '100%', height: 100, borderRadius: 16 }}
                        resizeMode="cover"
                      />
                      {/* Percentage Badge */}
                      <View style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        backgroundColor: '#112486',
                        paddingHorizontal: 6,
                        paddingVertical: 3,
                        borderTopRightRadius: 16,
                        borderBottomLeftRadius: 8
                      }}>
                        <Text style={{ color: 'white', fontSize: 9, fontWeight: 'bold' }}>
                          {investment.percentage}%
                        </Text>
                      </View>
                    </View>
                    <View style={{ padding: 6 }}>
                      <Text 
                        style={{ 
                          fontSize: 9, 
                          fontWeight: '600', 
                          color: '#111827',
                          marginBottom: 3,
                          lineHeight: 12
                        }}
                        numberOfLines={2}
                      >
                        Ramp raises $500 million at $22.5 billion ...
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ color: '#f59e0b', fontSize: 10, marginRight: 2 }}>★</Text>
                          <Text style={{ fontSize: 8, fontWeight: '600', color: '#111827' }}>4.8</Text>
                        </View>
                        <Text style={{ fontSize: 8, fontWeight: 'bold', color: '#111827' }}>
                          LKR 8,000,000
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        );

      case 'wallet':
        return <WalletScreen />;

      case 'history':
        return <HistoryScreen />;

      case 'profile':
        return <ProfileScreen />;

      default:
        return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Home Screen</Text></View>;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="dark-content" />
      {renderScreenContent()}
      <BottomNavigationBar activeTab={bottomNavActiveTab as 'home' | 'wallet' | 'profile' | 'projects' | 'add'} setActiveTab={handleSetBottomNavActiveTab} />
    </SafeAreaView>
  );
}
