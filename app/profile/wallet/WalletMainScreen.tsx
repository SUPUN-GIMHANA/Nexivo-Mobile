import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import CurrencyPickerComponent from 'components/CurrencyPickerComponent';
import { Currency } from 'data/CurrencyData';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import SuccessModal from 'components/SuccessModal';
import { LinearGradient } from 'expo-linear-gradient';

export default function WalletMainScreen() {
  const [transactionNotifications, setTransactionNotifications] = useState(false);
  const [twoFAVerification, setTwoFAVerification] = useState(false);
  const [currency, setCurrency] = useState<Currency | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const router = useRouter();

  const handleSaveChanges = () => {
    setShowSuccessModal(true);
  };

  const handleSuccessModalClose = (): void => {
    setShowSuccessModal(false);
  };

  function handleBack(): void {
    router.replace('../../profile/ProfileScreen');
  }

  return (
    <View className="flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView
        className="flex-1"
        style={{
          paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        }}>
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          {/* HEADER */}
          <View
            style={{
              height: 60,
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
            }}>
            {/* Back Button - Left aligned */}
            <View
              style={{
                position: 'absolute',
                left: 13,
                top: -60,
                bottom: 0,
                justifyContent: 'center',
                zIndex: 11,
              }}>
              <BackComponent onBackClick={handleBack} label={''} />
            </View>

            {/* Centered Title */}
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>
                Wallet Settings
              </Text>
            </View>
          </View>

          {/* CONTENT */}
          <ScrollView
            className="flex-1 px-4"
            contentContainerStyle={{ paddingTop: 16, paddingBottom: 160 }}
            keyboardShouldPersistTaps="handled">
            {/* Top Up Methods */}
            <TouchableOpacity className="flex-row items-center justify-between px-4 py-4 mt-2 bg-white rounded-xl">
              <Text className="text-base font-semibold text-gray-800">Top Up Methods</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            {/* Withdrawal Methods */}
            <TouchableOpacity className="flex-row items-center justify-between px-4 py-4 mt-3 bg-white rounded-xl">
              <Text className="text-base font-semibold text-gray-800">Withdrawal Methods</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </TouchableOpacity>

            {/* Transaction Notifications */}
            <View className="mt-6 flex-row items-center justify-between py-3.5">
              <Text className="text-base font-semibold text-gray-600">
                Transaction Notifications
              </Text>
              <Switch
                value={transactionNotifications}
                onValueChange={setTransactionNotifications}
                trackColor={{ false: '#E5E5EA', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#E5E5EA"
              />
            </View>

            {/* 2FA Verification */}
            <View className="mt-3 flex-row items-center justify-between py-3.5">
              <Text className="text-base font-semibold text-gray-600">2FA Verification</Text>
              <Switch
                value={twoFAVerification}
                onValueChange={setTwoFAVerification}
                trackColor={{ false: '#E5E5EA', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#E5E5EA"
              />
            </View>

            {/* Select Your Currency */}
            <View className="mt-3 flex-row items-center justify-between rounded-xl bg-white px-4 py-3.5">
              <Text className="text-base font-semibold text-gray-600">Select Your Currency</Text>
              <View className="flex-row items-center">
                <CurrencyPickerComponent
                  label=""
                  value={currency}
                  onValueChange={(c) => setCurrency(c)}
                />
              </View>
            </View>

            {/* Save Button */}
            <View className="w-full pt-8 pb-4 px-4 items-center">
              <TouchableOpacity
                onPress={handleSaveChanges}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Submit changes"
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className="mb-6 overflow-hidden rounded-xl"
                style={{
                  shadowColor: '#112486',
                  shadowOpacity: 0.12,
                  shadowRadius: 6,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3, // Android shadow
                }}>
                <LinearGradient
                  colors={['#112486', '#4B60CE']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="items-center justify-center rounded-xl"
                  style={{ paddingVertical: 14, paddingHorizontal: 18 }}>
                  <Text className="text-base font-bold text-white">Submit</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Success Modal */}
          <SuccessModal
            visible={showSuccessModal}
            message="Your information has been saved"
            onClose={handleSuccessModalClose}
            buttonText="OK"
          />

          {/* Bottom Navigation */}
          <BottomNavigationBar
            activeTab={'profile'}
            setActiveTab={function (tab: 'home' | 'wallet' | 'history' | 'profile'): void {
              switch (tab) {
                case 'home':
                  router.push('/homepage/InvestmentApp');
                  break;
                case 'wallet':
                  router.push('/wallet/WalletScreen');
                  break;
                case 'history':
                  router.push('/history/HistoryScreen');
                  break;
                case 'profile':
                  router.push('/profile/ProfileScreen');
                  break;
              }
            }}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
