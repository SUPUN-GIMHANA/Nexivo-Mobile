import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TextInput, 
  TouchableOpacity,
  SafeAreaView,
  StatusBar 
} from 'react-native';
import { Bell, Search, Wallet } from 'lucide-react-native';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';
import ProfileScreen from 'app/profile/ProfileScreen';
import HistoryScreen from 'app/history/HistoryScreen';
import WalletScreen from 'app/wallet/WalletScreen';
// import BottomNavigationBar from './BottomNavigationBar'; // Adjust path as needed

export default function InvestmentApp() {
  const [activeTab, setActiveTab] = useState('All');
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState('home');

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
    }, 4000); // Change post every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const currentPost = featuredPosts[currentPostIndex];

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

  const investments = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=400&fit=crop'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=400&fit=crop'
    }
  ];

  const tabs = ['All', 'Top Invest', 'Latest', 'Recommended', 'Nearby'];

  // Render different screens based on bottom navigation
  const renderScreenContent = () => {
  switch (bottomNavActiveTab) {
    case 'home':
      return (
        <ScrollView style={{ flex: 1 }}>
          {/* Your existing home screen content */}
          {/* Header */}
          <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 48, height: 48, marginRight: 12, backgroundColor: '#d1d5db', borderRadius: 24 }}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }}
                    style={{ width: 48, height: 48, borderRadius: 24 }}
                  />
                </View>
                <View>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>Supun Gimhan</Text>
                  <Text style={{ fontSize: 14, color: '#6b7280' }}>Founder & chairman at Pixel Wave</Text>
                </View>
              </View>
              <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
                <Bell size={24} color="#000" />
              </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 3, paddingVertical: 12, backgroundColor: '#f3f4f6', borderRadius: 32, marginRight: 10 }}>
                  <TextInput
                    placeholder="Search Category"
                    placeholderTextColor="#9CA3AF"
                    style={{ flex: 1, fontSize: 16, color: '#111827', paddingHorizontal: 16 }}
                  />
                  <Search size={20} color="#6B7280" style={{ marginRight: 16 }} />
                </View>
                <TouchableOpacity style={{ flex: 1, backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 12, borderRadius: 50, alignItems: 'center' }}>
                  <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>Search</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Featured Investment Card with Auto-Carousel */}
          <View style={{ paddingHorizontal: 24, marginTop: 16 }}>
            <View style={{ overflow: 'hidden', borderRadius: 24, backgroundColor: '#22c55e' }}>
              <View style={{ padding: 24, backgroundColor: currentPost.bgColor }}>
                <Text style={{ marginBottom: 8, fontSize: 24, fontWeight: 'bold', color: 'white' }}>{currentPost.title}</Text>
                <Text style={{ marginBottom: 24, fontSize: 14, color: 'white', opacity: 0.9 }}>
                  {currentPost.description}
                </Text>
                
                <View>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>{currentPost.amount}</Text>
                  <Text style={{ fontSize: 14, color: 'white', opacity: 0.9 }}>{currentPost.duration}</Text>
                  <Text style={{ fontSize: 14, color: 'white', opacity: 0.9 }}>{currentPost.location}</Text>
                </View>

                <Image
                  source={{ uri: currentPost.image }}
                  style={{ position: 'absolute', top: 0, right: 0, width: 192, height: '100%', opacity: 0.3 }}
                  resizeMode="cover"
                />
              </View>
            </View>
            
            {/* Carousel Indicators */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 12 }}>
              {featuredPosts.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setCurrentPostIndex(index)}
                  style={{
                    width: currentPostIndex === index ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: currentPostIndex === index ? '#2563eb' : '#d1d5db',
                    marginHorizontal: 4
                  }}
                />
              ))}
            </View>
          </View>

          {/* Categories Section */}
          <View style={{ paddingHorizontal: 24, marginTop: 32 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#111827' }}>Categories</Text>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ marginRight: 4, fontWeight: '600', color: '#2563eb' }}>See All</Text>
                <Text style={{ color: '#2563eb' }}>→</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -24, paddingHorizontal: 24 }}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={{ marginRight: 16, overflow: 'hidden', borderRadius: 16, width: 130 }}
                >
                  <Image
                    source={{ uri: category.image }}
                    style={{ width: '100%', height: 128 }}
                    resizeMode="cover"
                  />
                  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.2)' }} />
                  <Text style={{ position: 'absolute', fontSize: 14, fontWeight: 'bold', color: 'white', bottom: 12, left: 12 }}>
                    {category.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* For You Section */}
          <View style={{ paddingHorizontal: 24, paddingBottom: 24, marginTop: 32 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#111827' }}>For You</Text>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ marginRight: 4, fontWeight: '600', color: '#2563eb' }}>See All</Text>
                <Text style={{ color: '#2563eb' }}>→</Text>
              </TouchableOpacity>
            </View>

            {/* Tabs */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 24, marginHorizontal: -4 }}>
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={{
                    paddingHorizontal: 24,
                    paddingVertical: 8,
                    borderRadius: 9999,
                    marginRight: 12,
                    backgroundColor: activeTab === tab ? '#2563eb' : 'white',
                    borderWidth: activeTab === tab ? 0 : 1,
                    borderColor: '#e5e7eb'
                  }}
                >
                  <Text style={{
                    fontWeight: '600',
                    color: activeTab === tab ? 'white' : '#374151'
                  }}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Investment Cards */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
              {investments.map((investment) => (
                <TouchableOpacity
                  key={investment.id}
                  style={{ 
                    overflow: 'hidden', 
                    backgroundColor: 'white', 
                    borderRadius: 24, 
                    marginBottom: 16,
                    width: '48%',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 3
                  }}
                >
                  <Image
                    source={{ uri: investment.image }}
                    style={{ width: '100%', height: 140 }}
                    resizeMode="cover"
                  />
                  <View style={{ padding: 12 }}>
                    <Text style={{ 
                      fontSize: 16, 
                      fontWeight: 'bold', 
                      color: '#111827',
                      marginBottom: 8
                    }}>
                      Ramp raises $500 million at $22.5 billion ...
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ color: '#f59e0b', fontSize: 18, marginRight: 4 }}>★</Text>
                        <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>4.8</Text>
                      </View>
                      <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#111827' }}>
                        LKR 8,000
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
      <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={setBottomNavActiveTab} />
    </SafeAreaView>
  );
}