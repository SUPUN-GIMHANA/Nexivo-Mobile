import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Home, Wallet, History, User } from 'lucide-react-native';

export default function BottomNavigationBar({ 
  activeTab, 
  setActiveTab 
}: { 
  activeTab: 'home' | 'wallet' | 'history' | 'profile'; 
  setActiveTab: (tab: 'home' | 'wallet' | 'history' | 'profile') => void; 
}) {
  const tabs: { id: 'home' | 'wallet' | 'history' | 'profile'; label: string; icon: any }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <View style={{ 
      width: '100%', 
      backgroundColor: 'white',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8
    }}>
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-around',
        paddingHorizontal: 16,
        paddingVertical: 12
      }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={{ 
                flex: 1, 
                alignItems: 'center', 
                justifyContent: 'center',
                paddingVertical: 8
              }}
            >
              <Icon
                size={24}
                color={isActive ? '#2563eb' : '#6b7280'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 4,
                  fontWeight: isActive ? '600' : '500',
                  color: isActive ? '#2563eb' : '#6b7280'
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}