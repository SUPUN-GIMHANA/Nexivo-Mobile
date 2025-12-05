import React from 'react';
import { View, Text, SafeAreaView, ScrollView, StatusBar } from 'react-native';
import { Link, useRouter, } from 'expo-router';
import BackComponent from 'components/BackComponent';

export default function AccountLoginScreen() {

    const router = useRouter();
    const handleBackPress = (): void => {
        router.replace('/profile/helpdesk/HelpDeskMain');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            {/* Header */}
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
          <ScrollView className="flex-1 px-6 pt-6" style={{ position: 'relative', top: -45 }}>
          <View className="px-3 pb-2 pt-2">
            <View className="top-[-8vh] relative flex w-full items-center justify-center ">
              <BackComponent onBackClick={handleBackPress} label={''} />
              <Text
                className=" top-[-7.5vh] text-lg font-semibold text-black"
                style={{ fontSize: 20 }}>
                Reports And Feedbacks
              </Text>
            </View>
          </View>

            {/* Content */}

                {/* Question 1 */}
                <View className="mb-6">
                    <Text className="mb-2 text-base font-semibold text-gray-900" style={{ lineHeight: 23 }}>
                        1. Forgot password?
                    </Text>
                    <Text className="text-sm text-gray-600">
                        Use <Link href='../../auth/forgotpassword/ForgotPasswordEmail'><Text className="text-blue-600 underline">Forgot Password</Text></Link> link on login screen
                    </Text>
                </View>

                {/* Question 2 */}
                <View className="mb-6">
                    <Text className="mb-2 text-base font-semibold text-gray-900">
                        2. Can&apos;t receive verification code?
                    </Text>
                    <Text className="text-sm text-gray-600">
                        Check spam folder or try after 5 minutes.
                    </Text>
                </View>

                {/* Question 3 */}
                <View className="mb-6">
                    <Text className="mb-2 text-base font-semibold text-gray-900">
                        3. Email or phone already used?
                    </Text>
                    <Text className="text-sm text-gray-600">
                        The account may already exist; try &quot;Sign In&quot; instead of &quot;Sign Up&quot;.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView >
    );
}