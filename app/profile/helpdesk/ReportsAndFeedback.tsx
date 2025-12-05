import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import BackComponent from 'components/BackComponent';

export default function ReportsAndFeedback() {
  const router = useRouter();
  const handleBackPress = (): void => {
    router.replace('/profile/helpdesk/HelpDeskMain');
  };
  const faqItems = [
    {
      id: 1,
      question: 'How can I send feedback?',
      answer: 'Go to Help Desk → "Submit Request."'
    },
    {
      id: 2,
      question: 'How to report a fake project?',
      answer: 'Open project → click "Report Project."'
    },
    {
      id: 3,
      question: 'Can I suggest new features?',
      answer: 'Yes! Use the feedback form or email us.'
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View className="flex items-center px-2 py-1">
        <BackComponent onBackClick={handleBackPress} label={''} />
        <Text className="text-lg font-semibold text-black top-[-7.5vh]" style={{ fontSize: 20 }}>
          Reports & Feedback
        </Text>
      </View>

      {/* Content */}
      <ScrollView className="flex-1 px-4 pt-6">
        {faqItems.map((item) => (
          <View key={item.id} className="mb-6">
            <Text className="mb-2 text-base font-semibold text-gray-900">
              {item.id}. {item.question}
            </Text>
            <Text className="text-sm leading-5 text-gray-600">
              {item.answer}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}