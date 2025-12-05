import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  ChevronRight,
  FileText,
  HelpCircle,
  LogOut,
  Mail,
  Pencil,
  Shield,
  SlidersHorizontal,
  User2Icon,
  Wallet,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import ConfirmationModal from 'components/ConfirmationModal';
import ImagePickerBottomSheet from 'components/ImagePickerBottomSheet';

export default function ProfileScreen() {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [profileImage, setProfileImage] = useState<string>(
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
  );
  const [showImagePicker, setShowImagePicker] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  interface SettingItemProps {
    icon: React.ComponentType<{ size?: number; color?: string }>;
    title: string;
    onPress?: () => void;
  }

  const SettingItem: React.FC<SettingItemProps> = ({ icon: Icon, title, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center justify-between px-3 py-4 mb-3 bg-white shadow-slate rounded-xl">
      <View className="flex-row items-center flex-1">
        <View className="items-center justify-center w-10 h-10 mr-3 bg-gray-100 rounded-lg">
          <Icon size={20} color="#374151" />
        </View>
        <Text className="flex-1 text-base font-medium text-gray-900">{title}</Text>
      </View>
      <ChevronRight size={20} color="#9ca3af" />
    </TouchableOpacity>
  );

  const handleEditPhoto = () => {
    setShowImagePicker(true);
  };

  const requestPermissions = async () => {
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    return { cameraStatus, mediaStatus };
  };

  const pickImageFromGallery = async () => {
    try {
      const { mediaStatus } = await requestPermissions();

      if (mediaStatus !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Please grant access to your photo library to select an image.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setProfileImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const takePhoto = async () => {
    try {
      const { cameraStatus } = await requestPermissions();

      if (cameraStatus !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera access to take a photo.', [
          { text: 'OK' },
        ]);
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setProfileImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const handleImageOption = async (option: 'gallery' | 'camera') => {
    setShowImagePicker(false);
    if (option === 'gallery') {
      await pickImageFromGallery();
    } else {
      await takePhoto();
    }
  };

  return (
    <SafeAreaView
      className="flex-1 bg-gray-50"
      style={{ paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      <View className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="items-center px-6 pt-5 pb-5 ">
            {/* Avatar wrapper: use negative margin to make avatar overlap header bottom */}
            <View className="items-center w-full mb-2 -mt-1">
              {/* Make this container relative so the absolute button is positioned against it */}
              <View className="relative">
                <View className="w-32 h-32 overflow-hidden bg-gray-200 rounded-full">
                  <Image
                    source={{ uri: profileImage }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                </View>

                {/* Edit button: absolute and centered relative to the avatar container */}
                <TouchableOpacity
                  className="absolute h-10 w-10 items-center justify-center rounded-full bg-[#112486]"
                  onPress={handleEditPhoto}
                  style={{ left: '15.5%', transform: [{ translateX: -20 }], bottom: -12 }}>
                  <Pencil size={18} color="white" />
                </TouchableOpacity>
              </View>
            </View>

            <Text className="mt-4 mb-1 text-xl font-bold text-gray-900">Udara Sampath</Text>

            <View className="flex-row items-center">
              <Mail size={14} color="#6b7280" />
              <Text className="ml-2 text-sm text-gray-500">udarasampath568@gmail.com</Text>
            </View>
          </View>

          {/* Menu items */}
          <View className="px-4 pb-6 mt-6">
            <SettingItem
              icon={User2Icon}
              title="User Info"
              onPress={() => router.push('/profile/UserInfo')}
            />

            <SettingItem
              icon={SlidersHorizontal}
              title="Application Settings"
              onPress={() => router.push('/profile/applicationsettings/ApplicationSettingsUI')}
            />

            <SettingItem
              icon={Wallet}
              title="Wallet Settings"
              onPress={() => router.push('/profile/wallet/WalletMainScreen')}
            />

            <SettingItem
              icon={Shield}
              title="Privacy & Policy"
              onPress={() => router.push('/profile/privacypolicy/PrivacyPolicyScreen')}
            />

            <SettingItem
              icon={HelpCircle}
              title="Help Desk"
              onPress={() => router.push('/profile/helpdesk/HelpDeskMain')}
            />

            <SettingItem
              icon={FileText}
              title="Reports & Feedbacks"
              onPress={() => router.push('/profile/ReportFeedbackScreen')}
            />

            <SettingItem icon={LogOut} title="Log Out" onPress={handleLogout} />
          </View>
        </ScrollView>
      </View>

      {/* Logout confirmation */}
      <ConfirmationModal
        visible={showLogoutModal}
        title="Are you sure you want to log out?"
        message="You'll be signed out from your current session"
        cancelText="Cancel"
        confirmText="LOG OUT"
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={() => {
          setShowLogoutModal(false);
          router.replace('/auth/LoginScreen');
        }}
      />

      <ImagePickerBottomSheet
        visible={showImagePicker}
        onClose={() => setShowImagePicker(false)}
        onSelectGallery={() => handleImageOption('gallery')}
        onSelectCamera={() => handleImageOption('camera')}
      />
{/* 
      <BottomNavigationBar*/}
      

      {/*/> */}
    </SafeAreaView>
  );
}
