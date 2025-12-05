import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
// useSearchParams typing can sometimes mismatch; require at runtime and fall back safely
const _expoRouter: any = require('expo-router');
const useSearchParams: (() => Record<string, string | undefined>) | undefined = _expoRouter?.useSearchParams;
import { ArrowLeft } from 'lucide-react-native';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';

import ScheduleMeetingScreen from './ScheduleMeetingScreen';


export default function InvestmentProject() {
  const router = useRouter();
  const params = useSearchParams ? useSearchParams() : ({} as Record<string, string | undefined>);
  const projectName = params?.project ? decodeURIComponent(params.project) : 'Project';
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile'>('wallet');

  function setShowScheduleMeeting(arg0: boolean): void {
    throw new Error('Function not implemented.');
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header - back button + title */}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#f3f4f6' }}>
          <TouchableOpacity onPress={router.back} style={{ marginRight: 12, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
            <ArrowLeft size={20} color="#111827" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>{projectName}</Text>
            <Text style={{ fontSize: 13, color: '#6b7280' }}>Project Details</Text>
          </View>
          <TouchableOpacity>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#000">
              <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </TouchableOpacity>
        </View>

        {/* Project Image */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <View style={{ width: '100%', height: 220, backgroundColor: '#3b82f6', borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
            <View style={{ width: '100%', height: '100%', backgroundColor: '#93c5fd' }} />
            <View style={{ position: 'absolute', bottom: 12, right: 12, width: 48, height: 48, backgroundColor: '#fff', borderRadius: 24, alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#22c55e">
                <Path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </View>
        </View>

        {/* Title */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 4 }}>
            Ramp raises $500 million at $22.5 billion ...
          </Text>
          <Text style={{ fontSize: 13, color: '#6b7280', lineHeight: 18 }}>
            As CEO Eric Glyman puts it the company raised another $500 million "to pick up the pace" in redefining financial operations through AI.
          </Text>
        </View>

        {/* Overview */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 8 }}>Overview:</Text>
          <Text style={{ fontSize: 14, color: '#4b5563', lineHeight: 22 }}>
            EcoStay Resort is a sustainable tourism project located in the heart of Ella, designed to blend Eco-friendly architecture with luxury hospitality. The project aims to create a modern resort experience powered by renewable energy and built with local materials.
          </Text>
        </View>

        {/* Project Owner */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 8 }}>Project Owner:</Text>
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Cypso Hospitality (Private) Limited</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Business Type: Tourism & Hospitality</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Founded: 2020</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Registration No: BR2020/00987</Text>
          </View>
        </View>

        {/* Funding Info */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Funding Goal: LKR 25,000,000</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Minimum Investment: LKR 50,000</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Expected ROI: 12% annually</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Project Duration: 24 months</Text>
          </View>
        </View>

        {/* Project Highlights */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 8 }}>Project Highlights:</Text>
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• 30 Eco-lodges powered by solar energy</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Organic farm-to-table restaurant concept</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Rainwater harvesting and waste management systems</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Partnerships with local travel agencies for tourist packages</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Phase 1 construction 45% completed</Text>
          </View>
        </View>

        {/* Investment Use Breakdown */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 8 }}>Investment Use Breakdown:</Text>
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Construction & Landscaping – 50%</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Renewable Energy Setup – 20%</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Marketing & Branding – 15%</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Staff Training & Operations – 10%</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 4 }}>• Contingency – 5%</Text>
          </View>
        </View>

        {/* Additional Info */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>
              Verification Status: <Text style={{ fontWeight: '400', color: '#4b5563' }}>Verified Business</Text>
            </Text>
          </View>
          
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>
              Documents Available: <Text style={{ fontWeight: '400', color: '#4b5563' }}>Business Registration, Land Ownership Proof, Construction Plan, Feasibility Report</Text>
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>
              Risk Level: <Text style={{ fontWeight: '400', color: '#4b5563' }}>Medium</Text>
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>
              Category: <Text style={{ fontWeight: '400', color: '#4b5563' }}>Hospitality & Tourism</Text>
            </Text>
          </View>

          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>
              Location: <Text style={{ fontWeight: '400', color: '#4b5563' }}>Ella, Uva Province, Sri Lanka</Text>
            </Text>
          </View>
        </View>

    {/* Buttons */}
    <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
      {/* Invest Now Button */}
      <TouchableOpacity 
        style={{ width: '100%', paddingVertical: 16, backgroundColor: '#1e3a8a', borderRadius: 8, alignItems: 'center', marginBottom: 12 }}
        onPress={() => {
          // Navigate to InvestNow screen and pass the project name
          router.push(`/wallet/InvestNow?project=${encodeURIComponent(projectName)}` as any);
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff' }}>Invest Now</Text>
      </TouchableOpacity>

      {/* Secondary Buttons */}
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <TouchableOpacity 
          style={{ flex: 1, paddingVertical: 14, backgroundColor: '#cbd5e1', borderRadius: 8, alignItems: 'center' }}
          onPress={() => {
            // Navigate to ProjectOwner screen and pass the project name
            router.push(`/wallet/ProjectOwner?project=${encodeURIComponent(projectName)}` as any);
          }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#1e3a8a' }}>About the Owner</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={{ flex: 1, paddingVertical: 14, backgroundColor: '#cbd5e1', borderRadius: 8, alignItems: 'center' }}
          onPress={() => setShowScheduleMeeting(true)}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#1e3a8a' }}>Schedule a Meeting</Text>
        </TouchableOpacity>
      </View>
    </View>


  </ScrollView>
  <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={(tab) => setBottomNavActiveTab(tab)} />
</SafeAreaView>
);
}
