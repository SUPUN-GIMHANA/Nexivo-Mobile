import React from 'react';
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

interface HistoryItem {
  id: number;
  title: string;
  date: string;
  invested: string;
  roi: string;
  status: 'Completed' | 'Ongoing';
  image: string;
}

export default function HistoryScreen() {
  const historyItems: HistoryItem[] = [
    {
      id: 1,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      date: '10 Oct 2025',
      invested: 'LKR 25,000.00',
      roi: 'ROI 12%',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Ramp raises $500 million at $22.5 billion ...',
      date: '10 Oct 2025',
      invested: 'LKR 25,000.00',
      roi: 'ROI 12%',
      status: 'Ongoing',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=400&fit=crop'
    }
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView style={{ flex: 1 }}>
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

        {/* History Items */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 100 }}>
          {historyItems.map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: 'white',
                borderRadius: 24,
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
                style={{ width: '100%', height: 200 }}
                resizeMode="cover"
              />
              
              {/* Logo Badge */}
              <View style={{
                position: 'absolute',
                right: 16,
                top: 160,
                width: 56,
                height: 56,
                backgroundColor: 'white',
                borderRadius: 28,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3
              }}>
                <Text style={{ fontSize: 24 }}>🌾</Text>
              </View>

              {/* Content */}
              <View style={{ padding: 16 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 8
                }}>
                  {item.title}
                </Text>
                
                <Text style={{
                  fontSize: 14,
                  color: '#6b7280',
                  marginBottom: 16
                }}>
                  {item.date}
                </Text>

                {/* Investment Details */}
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8
                }}>
                  <Text style={{
                    fontSize: 14,
                    color: '#111827'
                  }}>
                    Invested : <Text style={{ fontWeight: 'bold' }}>{item.invested}</Text>
                  </Text>
                  
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center'
                  }}>
                    <Text style={{
                      fontSize: 14,
                      color: '#6b7280',
                      marginRight: 8
                    }}>
                      {item.roi}
                    </Text>
                    
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: item.status === 'Completed' ? '#10b981' : '#f59e0b',
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                      borderRadius: 12
                    }}>
                      <View style={{
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'white',
                        marginRight: 6
                      }} />
                      <Text style={{
                        color: 'white',
                        fontSize: 12,
                        fontWeight: '600'
                      }}>
                        {item.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}