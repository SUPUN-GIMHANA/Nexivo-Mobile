import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';

export default function AppSettings() {
    const router = useRouter();
    const handleBackPress = (): void => {
        router.replace('/profile/helpdesk/HelpDeskMain');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <View className="flex items-center px-2 py-1">
                <BackComponent onBackClick={handleBackPress} label={''} />
                <Text className="text-lg font-semibold text-black top-[-7.5vh]" style={{ fontSize: 20 }}>
                   App Settings
                </Text>
            </View>

            {/* Content */}
            <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
                {/* FAQ Item 1 */}
                <View className="px-5 py-4 mb-px">
                    <Text className="mb-2 text-sm font-semibold text-black">
                        1.How to change currency?
                    </Text>
                    <Text className="text-sm leading-5 text-gray-500">
                       Go to Wallet Settings → “Select Currency.”
                    </Text>
                </View>

                {/* FAQ Item 2 */}
                <View className="px-5 py-4 mb-px">
                    <Text className="mb-2 text-sm font-semibold text-black">
                        2. How to enable/disable notifications?
                    </Text>
                    <Text className="text-sm leading-5 text-gray-500">
                        App Settings → Notifications → Toggle On/Off.
                    </Text>
                </View>

            </ScrollView>
            <BottomNavigationBar activeTab={'profile'} setActiveTab={function (tab: 'home' | 'wallet' | 'history' | 'profile'): void {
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
            }} />
        </SafeAreaView>
    );
}