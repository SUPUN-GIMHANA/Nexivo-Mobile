import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import BackComponent from 'components/BackComponent';
import { projectVerificationFaqs } from 'data/ProjectVerificationFaqs';

export default function ProjectVerification() {
    const router = useRouter();

    const handleBackPress = (): void => {
        router.replace('/profile/helpdesk/HelpDeskMain');
    };

    const renderAnswer = (answer: string | string[]) => {
        if (Array.isArray(answer)) {
            return (
                <View className="space-y-2">
                    {answer.map((item, index) => (
                        <View key={index} className="flex-row items-start">
                            <Text className="mr-2 text-gray-600">•</Text>
                            <Text className="flex-1 text-sm text-gray-600">
                                {item}
                            </Text>
                        </View>
                    ))}
                </View>
            );
        }
        return (
            <Text className="text-sm leading-5 text-gray-600">
                {answer}
            </Text>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100">
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <View className="flex items-center px-2 py-1">
                <BackComponent onBackClick={handleBackPress} label={''} />
                <Text className="text-lg font-semibold text-black top-[-7.5vh]" style={{ fontSize: 20 }}>
                    Project Verification
                </Text>
            </View>

            <ScrollView className="flex-1 px-4 py-6" style={{ position: 'relative', top: -40 }}>
                {projectVerificationFaqs.map((faq, index) => (
                    <View key={faq.id} className="mb-6">
                        <Text className="mb-2 text-base font-semibold text-gray-900">
                            {index + 1}. {faq.question}
                        </Text>
                        {renderAnswer(faq.answer)}
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}