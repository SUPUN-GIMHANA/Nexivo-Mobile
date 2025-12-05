import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Wallet, User, Plus } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function NavigationBar({ 
  activeTab, 
  setActiveTab 
}: { 
  activeTab: 'home' | 'projects' | 'add' | 'wallet' | 'profile'; 
  setActiveTab: (tab: 'home' | 'projects' | 'add' | 'wallet' | 'profile') => void; 
}) {
  const router = useRouter();
  const tabs: { 
    id: 'home' | 'projects' | 'add' | 'wallet' | 'profile'; 
    label: string; 
    icon: any;
    isSpecial?: boolean;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Ionicons },
    { id: 'add', label: 'Add project', icon: Plus, isSpecial: true },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const primaryColor = '#1e40af'; // Deep blue matching the screenshot

  return (
    <View style={styles.container}>
      <View style={styles.navigationBar}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          // Special styling for the "Add project" button
          if (tab.isSpecial) {
            return (
                <TouchableOpacity
                key={tab.id}
                onPress={() => {
                  setActiveTab(tab.id);
                  // navigate to projects/home where appropriate
                  if (tab.id === 'projects') router.push('/owner/OwnerProjects/OwnerProjects' as any);
                }}
                style={{ 
                  flex: 1, 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  paddingVertical: 12
                }}
              >
                <View style={[styles.addButton, { backgroundColor: primaryColor }]}>
                  <Icon
                    size={32}
                    color="white"
                    strokeWidth={3}
                  />
                </View>
                <Text style={styles.addButtonLabel}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          }
          
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => {
                setActiveTab(tab.id);
                if (tab.id === 'projects') router.push('/owner/OwnerProjects/OwnerProjects' as any);
                if (tab.id === 'home') router.push('/owner/OwnerHomepage/OwnerHomepage' as any);
              }}
              style={{ 
                flex: 1, 
                alignItems: 'center', 
                justifyContent: 'center',
                paddingVertical: 8
              }}
            >
              {tab.id === 'projects' ? (
                <Ionicons
                  name="grid-outline"
                  size={28}
                  color={isActive ? primaryColor : '#4b5563'}
                />
              ) : (
                <Icon
                  size={28}
                  color={isActive ? primaryColor : '#4b5563'}
                  strokeWidth={2}
                />
              )}
              <Text style={[
                styles.tabLabel,
                { color: isActive ? primaryColor : '#4b5563' }
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navigationBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    paddingTop: -3,
    paddingBottom: 16,
    backgroundColor: '#f5f5f5',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
  addButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -20,
  },
  addButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    marginTop: -32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#1f2937',
  },
});