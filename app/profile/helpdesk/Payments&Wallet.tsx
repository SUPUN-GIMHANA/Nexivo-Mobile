import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import { PaymentsWalletFaqs as faqs } from '../../../data/PaymentsWalletFaqs';
import React from 'react';
import { Linking, SafeAreaView, StatusBar, View, Text, ScrollView } from 'react-native';

   
const PaymentsWalletScreen = () => {
    const router = useRouter();
    const handleEmailPress = () => {
        Linking.openURL('mailto:support@theinvestor.lk');
    };

    const handleBackPress = (): void => {
        router.replace('/profile/helpdesk/HelpDeskMain');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            {/* Header */}
            <View className="flex items-center px-4 py-3">
                <BackComponent onBackClick={handleBackPress} label={''} />
                <Text className="relative text-lg font-semibold text-black top-[-63] " style={{ fontSize: 20 }}>
                    Payments & Wallet
                </Text>
            </View>
            {/* FAQ List */}
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false} style={{position: 'relative', top: -45 }}>
                {faqs.map((faq) => (
                    <View key={faq.id} className="px-6 pt-6 pb-2">
                        <Text className="mb-3 text-base font-semibold text-black" style={{ lineHeight: 22 }}>
                            {faq.id}. {faq.question}
                        </Text>
                        {faq.hasEmail ? (
                            <Text className="text-sm text-gray-600" style={{ lineHeight: 20 }}>
                                {faq.answer}
                                <Text className="text-blue-600" onPress={handleEmailPress}>
                                    {faq.emailText}
                                </Text>
                                {faq.answerEnd}
                            </Text>
                        ) : (
                            <Text className="text-sm text-gray-600" style={{ lineHeight: 20 }}>
                                {faq.answer}
                            </Text>
                        )}
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

export default PaymentsWalletScreen;