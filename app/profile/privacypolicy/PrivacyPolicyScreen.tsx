import React from 'react';
import { ScrollView, StatusBar, Text, View, SafeAreaView } from 'react-native';
import { privacyPolicyData } from 'data/PrivacyPolicyData';
import { router } from 'expo-router';
import BackComponent from 'components/BackComponent';

export default function PrivacyPolicyScreen() {
  const renderSection = (section: any, index: number) => (
    <View key={index} style={{ marginBottom: 24 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'black', marginBottom: 8 }}>
        {section.title}
      </Text>

      {section.content && (
        <Text style={{ fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 12 }}>
          {section.content}
        </Text>
      )}

      {section.subsections?.map((sub: string, i: number) => (
        <Text key={i} style={{ fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 8 }}>
          {sub}
        </Text>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* HEADER WRAPPER */}
      <View
        style={{
          paddingTop: 0,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          height: 55,
        }}
      >
        {/* LEFT BACK BUTTON */}
               <View style={{ position: 'absolute', left: 1, top: -65, bottom: 0, justifyContent: 'center' }}>
                 <BackComponent onBackClick={() => router.replace('/profile/ProfileScreen')} label="" />
               </View>

        {/* CENTER TITLE */}
        <Text style={{ fontSize: 20, fontWeight: '600', color: 'black' }}>
          Privacy Policy
        </Text>
      </View>

      {/* CONTENT */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#6B7280', marginBottom: 24 }}>
          Updated on Oct 07, 2025
        </Text>

        {privacyPolicyData.map(renderSection)}
      </ScrollView>
    </SafeAreaView>
  );
}
