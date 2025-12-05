import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Using your InputComponent
import InputComponent from '../../components/InputComponent';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import SuccessModal from '../../components/SuccessModal';

const ChangePasswordScreen = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const router = useRouter();

  const handleResetPassword = () => {
    setError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Password doesn't match");
      return;
    }

    // Handle password reset logic here
    console.log('Password reset successful');
    setShowSuccessModal(true)
  };

  function handleBack(): void {
    router.replace('../../profile/UserInfo');
  }

  const handleModalClose = () => {
    setShowSuccessModal(false);
    // Optionally navigate back or refresh
    router.replace('/profile/UserInfo');
  };


  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-100"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header */}
      <View className="relative flex w-full items-center justify-center bg-gray-100">
        <BackComponent onBackClick={handleBack} label={''} />
        <Text className="top-[-7.5vh] text-lg font-semibold text-black" style={{ fontSize: 20 }}>
          Change Password
        </Text>
      </View>

      {/* Form */}
      <View className="flex-1 px-6 pt-6" style={{ position: 'relative', top: -60 }}>
        <View className="mb-5">
          <InputComponent
            label="Current Password"
            placeholder="Enter your current password"
            validate="PASSWORD"
            value={currentPassword}
            onValueChange={setCurrentPassword}
          />
        </View>

        <View className="mb-5">
          <InputComponent
            label="New Password"
            placeholder="Enter your new password"
            validate="PASSWORD"
            value={newPassword}
            onValueChange={setNewPassword}
          />
        </View>

        <View className="mb-5">
          <InputComponent
            label="Confirm New Password"
            placeholder="Confirm your new password"
            validate="PASSWORD"
            value={confirmPassword}
            onValueChange={setConfirmPassword}
          />
        </View>

        {/* Error and Forgot Password */}
        <View className="mb-8 mt-2 flex-row items-center justify-between">
          {error ? <Text className="text-xs text-red-500">{error}</Text> : <View />}
          <TouchableOpacity
            onPress={() => router.replace('/auth/forgotpassword/ForgotPasswordEmail')}>
            <Text className="gray-500 text-lg">Forget Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Reset Button */}
        <TouchableOpacity
          className="h-12 items-center justify-center rounded-lg bg-blue-900"
          onPress={handleResetPassword}>
          <Text className="text-base font-semibold text-white">Reset Password</Text>
        </TouchableOpacity>
      </View>

      <SuccessModal
        visible={showSuccessModal}
        message="Your Password Has Been changed Successfully"
        onClose={handleModalClose}
      />

      {/*<BottomNavigationBar activeTab={'profile'} setActiveTab={function (tab: 'home' | 'wallet' | 'history' | 'profile'): void {*/}
      {/*    switch (tab) {*/}
      {/*        case 'home':*/}
      {/*            router.push('/homepage/InvestmentApp');*/}
      {/*            break;*/}
      {/*        case 'wallet':*/}
      {/*            router.push('/wallet/WalletScreen');*/}
      {/*            break;*/}
      {/*        case 'history':*/}
      {/*            router.push('/history/HistoryScreen');*/}
      {/*            break;*/}
      {/*        case 'profile':*/}
      {/*            router.push('/profile/ProfileScreen');*/}
      {/*            break;*/}
      {/*    }*/}
      {/*}} />*/}
    </KeyboardAvoidingView>
  );
};

export default ChangePasswordScreen;
