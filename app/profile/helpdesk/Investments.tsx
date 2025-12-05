import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';

export default function InvestmentsScreen() {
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
                   Investments
                </Text>
            </View>

            {/* Content */}
            <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false} style={{ position: 'relative', top: -45 }}>
                {/* FAQ Item 1 */}
                <View className="px-5 py-4 mb-px ">
                    <Text className="mb-2 text-base font-semibold text-black">
                        1. How can I invest in a project?
                    </Text>
                    <Text className="text-sm leading-5 text-gray-500">
                        Open a project → click Invest Now → choose amount → confirm.
                    </Text>
                </View>

                {/* FAQ Item 2 */}
                <View className="px-5 py-4 mb-px ">
                    <Text className="mb-2 text-base font-semibold text-black">
                        2. When will I get ROI?
                    </Text>
                    <Text className="text-sm leading-5 text-gray-500">
                        ROI depends on project duration; see &quot;Next ROI Payout&quot; date in Investment History.
                    </Text>
                </View>

                {/* FAQ Item 3 */}
                <View className="px-5 py-4 mb-px ">
                    <Text className="mb-2 text-base font-semibold text-black">
                        3. Can I cancel an investment?
                    </Text>
                    <Text className="text-sm leading-5 text-gray-500">
                        No direct cancellation after confirmation, but contact support for exceptional cases
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}