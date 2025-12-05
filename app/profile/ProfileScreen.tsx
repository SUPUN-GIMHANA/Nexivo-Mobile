import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  SafeAreaView,
  StatusBar,
  Alert
} from 'react-native';
import { ChevronRight, Mail, Wallet, Shield, HelpCircle, FileText, LogOut, User2Icon } from 'lucide-react-native';

export default function ProfileScreen() {
  type Settings = {
    walletSettings: boolean;
    privacyPolicy: boolean;
    helpDesk: boolean;
    reportsFeedback: boolean;
  };

  const [settings, setSettings] = React.useState<Settings>({
    walletSettings: true,
    privacyPolicy: false,
    helpDesk: true,
    reportsFeedback: true
  });

  const handleToggle = (setting: keyof Settings) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Log Out",
          style: "destructive",
          onPress: () => console.log("User logged out")
        }
      ]
    );
  };

  interface SettingItemProps {
    icon: React.ComponentType<{ size?: number; color?: string }>;
    title: string;
    value?: boolean;
    onToggle?: (value: boolean) => void;
    isToggle?: boolean;
    isLast?: boolean;
    onPress?: () => void;
  }

  const SettingItem: React.FC<SettingItemProps> = ({ icon: Icon, title, value, onToggle, isToggle = false, isLast = false, onPress }) => (
    <TouchableOpacity 
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 4,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: '#e5e7eb'
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <View style={{ 
          width: 40, 
          height: 40, 
          borderRadius: 8, 
          backgroundColor: '#f3f4f6', 
          alignItems: 'center', 
          justifyContent: 'center',
          marginRight: 12
        }}>
          <Icon size={20} color="#374151" />
        </View>
        <Text style={{ fontSize: 16, color: '#111827', flex: 1 }}>{title}</Text>
      </View>
      
      {isToggle ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#d1d5db', true: '#3b82f6' }}
          thumbColor={value ? '#ffffff' : '#f9fafb'}
        />
      ) : (
        <ChevronRight size={20} color="#9ca3af" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={{ flex: 1 }}>
        {/* Header Section */}
        <View style={{ 
          backgroundColor: 'white', 
          paddingHorizontal: 24, 
          paddingVertical: 32,
          alignItems: 'center',
          borderBottomWidth: 1,
          borderBottomColor: '#e5e7eb'
        }}>
          <View style={{ 
            width: 100, 
            height: 100, 
            borderRadius: 50, 
            backgroundColor: '#3b82f6',
            marginBottom: 16,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4
          }}>
            <Text style={{ fontSize: 36, fontWeight: 'bold', color: 'white' }}>
              US
            </Text>
          </View>
          
          <Text style={{
            fontSize: 24, 
            fontWeight: 'bold', 
            color: '#111827',
            marginBottom: 4
          }}>
            Udara Sampath
          </Text>
          
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Mail size={16} color="#6b7280" />
            <Text style={{ 
              fontSize: 16, 
              color: '#6b7280',
              marginLeft: 8
            }}>
              udarasampath568@gmail.com
            </Text>
          </View>
        </View>

        {/* User Info Section */}
        <View style={{ 
          backgroundColor: 'white', 
          marginTop: 24,
          paddingHorizontal: 20
        }}>

          {/* Application Settings */}
          <View style={{ paddingVertical: 8 }}>

            <SettingItem
              icon={User2Icon}
              title="User Info"
              onPress={() => console.log("Navigate to User Info")}
              isLast={false}            />

            <SettingItem
              icon={Wallet}
              title="Wallet Settings"
              onPress={() => console.log("Navigate to Wallet Settings")}
              isLast={false}            />

            <SettingItem
              icon={Shield}
              title="Privacy & Policy"
              onPress={() => console.log("Navigate to Privacy & Policy")}
              isLast={false}           />

            <SettingItem
              icon={HelpCircle}
              title="Help Desk"
              onPress={() => console.log("Navigate to Help Desk")}
              isLast={false}           />

            <SettingItem
              icon={FileText}
              title="Reports & Feedbacks"
              onPress={() => console.log("Navigate to Reports & Feedbacks")}
              isLast={false}          />

            <SettingItem
              icon={LogOut}
              title="Log Out"
              onPress={handleLogout}
              isLast={true} value={undefined} onToggle={undefined}            />
          </View>
        </View>

        {/* Additional Info Section (Optional) */}
        <View style={{ 
          backgroundColor: 'white', 
          marginTop: 24,
          marginBottom: 24,
          paddingHorizontal: 20,
          borderRadius: 12,
          marginHorizontal: 16
        }}>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}