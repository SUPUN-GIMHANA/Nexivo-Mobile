import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TextInput,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { Bell, Search } from 'lucide-react-native';
import HistoryDetailScreen from './HistoryDetailScreen';
import Profile from '../../components/profile';

interface HistoryItem {
  id: number;
  title: string;
  date: string;
  invested: string;
  roi: string;
  status: 'Completed' | 'Ongoing' | 'Pending';
  image: string;
  investors?: number;
  fundingGoal?: string;
}

export default function HistoryScreen() {
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);

  const historyItems: HistoryItem[] = [
    {
      id: 1,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      date: '10 Oct 2025',
      invested: 'LKR 25,000.00',
      roi: 'ROI 12%',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=400&fit=crop',
      investors: 150,
      fundingGoal: 'LKR 8,000,000'
    },
    {
      id: 2,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      date: '10 Oct 2025',
      invested: 'LKR 25,000.00',
      roi: 'ROI 12%',
      status: 'Ongoing',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=400&fit=crop',
      investors: 150,
      fundingGoal: 'LKR 8,000,000'
    },
    {
      id: 3,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      date: '10 Oct 2025',
      invested: 'LKR 25,000.00',
      roi: 'ROI 12%',
      status: 'Pending',
      image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=400&fit=crop',
      investors: 150,
      fundingGoal: 'LKR 8,000,000'
    }
  ];

  // Calculate progress based on status
  const getProgress = (status: string) => {
    if (status === 'Completed') return 100;
    if (status === 'Ongoing') return 45;
    return 0;
  };

  // Show detail screen if an item is selected
  if (selectedItem) {
    return <HistoryDetailScreen item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
          <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
            <View style={{ marginBottom: 24 }}>
              <Profile onBellPress={() => {}} />
            </View>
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

        {/* History Items */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 100 }}>
          {historyItems.map((item) => {
            const progress = getProgress(item.status);
            
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setSelectedItem(item)}
                style={{
                  backgroundColor: 'white',
                  borderRadius: 16,
                  marginBottom: 16,
                  overflow: 'hidden',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3
                }}
              >
                {/* Image */}
                <Image
                  source={{ uri: item.image }}
                  style={{ width: '100%', height: 140 }}
                  resizeMode="cover"
                />
                
                {/* Logo Badge */}
                <View style={{
                  position: 'absolute',
                  right: 16,
                  top: 100,
                  width: 50,
                  height: 50,
                  backgroundColor: 'white',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3
                }}>
                  <Text style={{ fontSize: 22 }}>🌾</Text>
                </View>

                {/* Content */}
                <View style={{ padding: 12, paddingTop: 10 }}>
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: 2,
                    lineHeight: 17
                  }}>
                    {item.title}
                  </Text>
                  
                  <Text 
                    style={{
                      fontSize: 10,
                      color: '#6b7280',
                      marginBottom: 8,
                      lineHeight: 14
                    }}
                    numberOfLines={2}
                  >
                    At ODD Eric Gyamfi puts the company raised another $500 million to "pick up the pace" in redefining financial operations through AI.
                  </Text>

                  {/* Investors Count and Funding Goal Row */}
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6
                  }}>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center'
                    }}>
                      <View style={{
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: '#f59e0b',
                        marginRight: 4
                      }} />
                      <Text style={{
                        fontSize: 10,
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>
                        {item.investors} Investors
                      </Text>
                    </View>
                    
                    <Text style={{
                      fontSize: 10,
                      color: '#111827',
                      fontWeight: '600'
                    }}>
                      {item.fundingGoal}
                    </Text>
                  </View>

                  {/* Progress Bar and Status Row */}
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    {/* Progress Bar */}
                    <View style={{
                      flex: 1,
                      height: 4,
                      backgroundColor: '#e5e7eb',
                      borderRadius: 10,
                      overflow: 'hidden',
                      marginRight: 8
                    }}>
                      <View style={{
                        height: '100%',
                        width: `${progress}%`,
                        backgroundColor: item.status === 'Completed' ? '#06A819' : item.status === 'Ongoing' ? '#f59e0b' : '#6b7280',
                        borderRadius: 10
                      }} />
                    </View>

                    {/* Percentage */}
                    <Text style={{
                      fontSize: 10,
                      fontWeight: '700',
                      color: item.status === 'Completed' ? '#06A819' : item.status === 'Ongoing' ? '#f59e0b' : '#6b7280',
                      marginRight: 8,
                      minWidth: 32
                    }}>
                      {progress}%
                    </Text>

                    {/* Status Badge with Icon */}
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                      <Image 
                        source={
                          item.status === 'Completed' 
                            ? require('../../assets/icons/Completed.png')
                            : item.status === 'Ongoing'
                            ? require('../../assets/icons/Ongoing.png')
                            : require('../../assets/icons/Pending.png')
                        }
                        style={{ width: 12, height: 12, marginRight: 3 }}
                        resizeMode="contain"
                      />
                      <Text style={{
                        color: item.status === 'Completed' ? '#06A819' : item.status === 'Ongoing' ? '#f59e0b' : '#6b7280',
                        fontSize: 10,
                        fontWeight: '600'
                      }}>
                        {item.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}