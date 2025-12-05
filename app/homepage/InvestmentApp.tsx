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
import { Bell, Search } from 'lucide-react-native';
import Profile from '../../components/profile';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';
import ProfileScreen from 'app/profile/ProfileScreen';
import HistoryScreen from 'app/history/HistoryScreen';
import WalletScreen from 'app/wallet/WalletScreen';
import ProjectListingPage from './ProjectListingPage';

export default function InvestmentApp() {
  const [activeTab, setActiveTab] = useState('All');
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile'>('home');
  const [showCategories, setShowCategories] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'projectListing'>('home');

  // When categories view is shown we want bottom nav presses to close it and navigate.
  const handleSetBottomNavActiveTab = (tab: 'home' | 'wallet' | 'history' | 'profile') => {
    setBottomNavActiveTab(tab);
    // if the categories overlay/screen is open, close it when user taps nav
    if (showCategories) setShowCategories(false);
    // if we are viewing a pushed page (like ProjectListing), return to home when nav pressed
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

  // Overlay colors for each featured post (left-to-right fade to transparent)
  const overlayColors = [
    'rgba(16,185,129,0.95)', // green
    'rgba(250,204,21,0.9)',  // yellow
    'rgba(96,165,250,0.9)',  // light blue
    'rgba(210,180,140,0.9)', // light brown / tan
    'rgba(6,182,212,0.9)'    // light cyan/blue
  ];
  const overlayColor = overlayColors[currentPostIndex % overlayColors.length];

  const categories = [
    {
      id: 1,
      title: 'Business &\nStartup',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Real Estate\nInvestment',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Agriculture',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    }
  ];

  const allCategories = [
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

  const handleSeeAllCategories = () => {
    setShowCategories(true);
  };

  // Categories Screen Component
  const CategoriesScreen = () => {
    return (
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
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

        {/* Categories List */}
        <ScrollView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
          <View style={{ padding: 16 }}>
            {allCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={{
                  marginBottom: 16,
                  borderRadius: 20,
                  overflow: 'hidden',
                  height: 130,
                }}
              >
                <Image
                  source={{ uri: category.image }}
                  style={{ width: '100%', height: '100%', position: 'absolute' }}
                  resizeMode="cover"
                />
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', padding: 20, justifyContent: 'flex-end' }}>
                  <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginBottom: 4 }}>
                    {category.title}
                  </Text>
                  <Text style={{ fontSize: 14, color: 'white', opacity: 0.9 }}>
                    {category.projects} Projects
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  };

  // Render different screens based on bottom navigation
  const renderScreenContent = () => {
    // Show Categories Screen
    if (showCategories) {
      return <CategoriesScreen />;
    }
    if (currentScreen === 'projectListing') {
      return <ProjectListingPage onBack={() => setCurrentScreen('home')} />;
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

            {/* Featured Investment Card with Auto-Carousel */}
            <View style={{ paddingHorizontal: 24, marginTop: 8 }}>
              <View style={{ overflow: 'hidden', borderRadius: 20, height: 160 }}>
                <ImageBackground
                  source={{ uri: currentPost.image }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                >
                  <LinearGradient
                    // Fade the chosen color on the left to transparent on the right
                    colors={[ overlayColor, 'transparent' ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ flex: 1 }}
                  >
                    <View style={{ padding: 16, height: '100%', justifyContent: 'space-between' }}>
                      <View>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 4 }}>{currentPost.title}</Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.95, lineHeight: 16, marginBottom: 16 }} numberOfLines={2}>
                          {currentPost.description}
                        </Text>
                      </View>

                      <View style={{ gap: 2 }}>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.95, fontWeight: '500' }}>{currentPost.amount}</Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.9 }}>{currentPost.duration}</Text>
                        <Text style={{ fontSize: 11, color: 'white', opacity: 0.9 }}>{currentPost.location}</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </ImageBackground>
              </View>

              {/* Carousel Indicators */}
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

            {/* Categories Section */}
            <View style={{ paddingHorizontal: 24, marginTop: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>Categories</Text>
                <TouchableOpacity 
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={handleSeeAllCategories}
                >
                  <Text style={{ marginRight: 4, fontWeight: '600', color: '#2563eb' }}>See All</Text>
                  <Text style={{ color: '#2563eb' }}>→</Text>
                </TouchableOpacity>
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -24, paddingHorizontal: 24 }} contentContainerStyle={{ paddingRight: 24 }}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={{ marginRight: 16, width: 100 }}
                  >
                    <View style={{ overflow: 'hidden', borderRadius: 16, marginBottom: 8 }}>
                      <Image
                        source={{ uri: category.image }}
                        style={{ width: 100, height: 100 }}
                        resizeMode="cover"
                      />
                    </View>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: '#111827', textAlign: 'center', lineHeight: 16 }}>
                      {category.title.replace('\n', ' ')}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* For You Section */}
            <View style={{ paddingHorizontal: 24, paddingBottom: 24, marginTop: 32 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>For You</Text>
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
                        style={{ width: '100%', height: 115, borderRadius: 16 }}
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
        return (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Home Screen</Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="dark-content" />

      {/* Main Content */}
      {renderScreenContent()}

      {/* Bottom Navigation Bar */}
      <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={handleSetBottomNavActiveTab} />
    </SafeAreaView>
  );
}