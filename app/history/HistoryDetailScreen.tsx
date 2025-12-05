import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { ChevronLeft, Download } from 'lucide-react-native';
import RatingsFeedbackScreen from './RatingsFeedbackScreen';
import { useRouter } from 'expo-router';

interface HistoryDetailScreenProps {
  item: {
    id: number;
    title: string;
    date: string;
    invested: string;
    roi: string;
    status: 'Completed' | 'Ongoing' | 'Pending';
    image: string;
    progress?: number;
  };
  onBack: () => void;
}

export default function HistoryDetailScreen({ item, onBack }: HistoryDetailScreenProps) {
  const [showRatingsFeedback, setShowRatingsFeedback] = useState(false);
  const router = useRouter();

  // Show Ratings & Feedback screen
  if (showRatingsFeedback) {
    return <RatingsFeedbackScreen onBack={() => setShowRatingsFeedback(false)} />;
  }

  // Calculate progress based on status
  const getProgress = () => {
    if (item.status === 'Completed') return 100;
    if (item.status === 'Ongoing') return 45;
    return 0;
  };

  const progress = getProgress();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <ScrollView style={{ flex: 1, backgroundColor: '#f8f8f8' }}>
        {/* Header */}
        <View style={{ 
          paddingHorizontal: 20, 
          paddingTop: 16, 
          paddingBottom: 16, 
          backgroundColor: '#ffffff',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <TouchableOpacity 
              onPress={onBack}
              style={{ 
                width: 40, 
                height: 40, 
                justifyContent: 'center', 
                alignItems: 'flex-start',
                marginRight: 4
              }}
            >
              <ChevronLeft size={26} color="#000" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '500', color: '#000', flex: 1 }} numberOfLines={1}>
              {item.title}
            </Text>
          </View>
        </View>

        {/* Main Content Container */}
        <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
          {/* Image Card with Rounded Corners */}
          <View style={{
            backgroundColor: 'white',
            borderRadius: 20,
            overflow: 'hidden',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.06,
            shadowRadius: 6,
            elevation: 2,
            marginBottom: 20
          }}>
            {/* Image with Logo Badge */}
            <View style={{ position: 'relative' }}>
              <Image
                source={{ uri: item.image }}
                style={{ width: '100%', height: 190 }}
                resizeMode="cover"
              />
              
              {/* Logo Badge - positioned over image */}
              <View style={{
                position: 'absolute',
                right: 20,
                bottom: -22,
                width: 44,
                height: 44,
                backgroundColor: 'white',
                borderRadius: 22,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 8,
                elevation: 4
              }}>
                <Text style={{ fontSize: 22 }}>🌾</Text>
              </View>
            </View>

            {/* Content Below Image */}
            <View style={{ padding: 20, paddingTop: 14 }}>
              {/* Title and Date */}
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#1a1a1a', marginBottom: 2, lineHeight: 20 }}>
                {item.title}
              </Text>
              <Text style={{ fontSize: 12, color: '#737373', marginBottom: 14 }}>
                {item.date}
              </Text>

              {/* Investment and ROI Row */}
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10
              }}>
                <Text style={{ fontSize: 13, color: '#1a1a1a', fontWeight: '400' }}>
                  Invested : <Text style={{ fontWeight: '700', color: '#000' }}>{item.invested}</Text>
                </Text>
                
                {/* ROI text color changed to black as requested */}
                <Text style={{ fontSize: 13, color: '#000', fontWeight: '500' }}>
                  {item.roi}
                </Text>
              </View>

              {/* Progress Section - all elements on same line with proper spacing */}
              <View style={{ marginBottom: 0 }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 6
                }}>
                  {/* Progress Bar (much longer) */}
                  <View style={{
                    flex: 1,
                    height: 4,
                    backgroundColor: '#e8e8e8',
                    borderRadius: 10,
                    overflow: 'hidden',
                    marginRight: 12
                  }}>
                    <View style={{
                      height: '100%',
                      width: `${progress}%`,
                      backgroundColor: item.status === 'Completed' ? '#00b87c' : item.status === 'Ongoing' ? '#f59e0b' : '#ef4444',
                      borderRadius: 10
                    }} />
                  </View>

                  {/* Percentage after the bar */}
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: item.status === 'Completed' ? '#00b87c' : item.status === 'Ongoing' ? '#f59e0b' : '#ef4444',
                    marginRight: 20
                  }}>
                    {progress}%
                  </Text>

                  {/* Status (icon + text) */}
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image 
                      source={
                        item.status === 'Completed' 
                          ? require('../../assets/icons/Completed.png')
                          : item.status === 'Ongoing'
                          ? require('../../assets/icons/Ongoing.png')
                          : require('../../assets/icons/Pending.png')
                      }
                      style={{ width: 18, height: 18, marginRight: 6 }}
                      resizeMode="contain"
                    />
                    <Text style={{
                      color: item.status === 'Completed' ? '#00b87c' : item.status === 'Ongoing' ? '#f59e0b' : '#6b7280',
                      fontSize: 14,
                      fontWeight: '600'
                    }}>
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* System Note (Only for Pending) */}
        {item.status === 'Pending' && (
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              System Note:
            </Text>
            <Text style={{ fontSize: 13, color: '#666', lineHeight: 20 }}>
              Your investment is under review by the verification team. The's documentation is being verified. The invested amount of LKR 100,000.00 is on hold and will be processed once verification is complete.
            </Text>
          </View>
        )}

        {/* Text Sections */}
        <View style={{ paddingHorizontal: 20 }}>
          {/* Overview Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Overview:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              EcoStay Resort is a sustainable tourism project located in the heart of Ella, designed to blend Eco-friendly architecture with luxury hospitality. The project aims to create a modern resort experience powered by renewable energy and built with local materials.
            </Text>
          </View>

          {/* Project Owner Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Project Owner:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              • Cypso Hospitality (Private) Limited{'\n'}
              • Business Type: Tourism & Hospitality{'\n'}
              • Founded: 2020{'\n'}
              • Registration No: BR2020/00987
            </Text>
          </View>

          {/* Project Highlights Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Project Highlights:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              • 30 Eco-lodges powered by solar energy{'\n'}
              • Organic farm-to-table restaurant concept{'\n'}
              • Rainwater harvesting and waste management systems{'\n'}
              • Partnerships with local travel agencies for tourist packages{'\n'}
              • Phase 1 construction 45% completed
            </Text>
          </View>

          {/* Investment Summary Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Investment Summary:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              • Funding Goal: LKR 25,000,000{'\n'}
              • Minimum Investment: LKR 50,000{'\n'}
              • Expected ROI: 12% annually{'\n'}
              • Project Duration: 24 months{'\n'}
              • Your Investment: LKR 100,000{'\n'}
              • Date Invested: 04 Oct 2025{'\n'}
              • Completed Date: 04 Oct 2027{'\n'}
              • Current Status: {item.status}{'\n'}
              • Final ROI Achieved: 12% x 2 years = 24%{'\n'}
              • Total Return Received: LKR 124,000{'\n'}
              • Withdrawal Status: Transferred to Wallet{'\n'}
              • Project Outcome: Successfully completed and operational
            </Text>
          </View>

          {/* Investment Use Breakdown Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Investment Use Breakdown:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              • Construction & Landscaping – 50%{'\n'}
              • Renewable Energy Setup – 20%{'\n'}
              • Marketing & Branding – 15%{'\n'}
              • Operational Equipment – 10%{'\n'}
              • Contingency – 5%
            </Text>
          </View>

          {/* Legal & Compliance Section */}
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#000', marginBottom: 8 }}>
              Legal & Compliance:
            </Text>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              Documents Available: Business Registration, Land Ownership Proof, Construction Plan, Feasibility Report
            </Text>
          </View>

          {/* Risk Level Section */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 13, color: '#4d4d4d', lineHeight: 20 }}>
              <Text style={{ fontWeight: '700', color: '#000' }}>Risk Level:</Text> Medium{'\n'}
              <Text style={{ fontWeight: '700', color: '#000' }}>Category:</Text> Hospitality & Tourism{'\n'}
              <Text style={{ fontWeight: '700', color: '#000' }}>Location:</Text> Ella, Uva Province, Sri Lanka
            </Text>
          </View>

          {/* Bottom Buttons */}
          <View style={{ marginBottom: 32 }}>
            {item.status === 'Completed' ? (
              // For Completed status - show 2 buttons
              <>
                {/* Add Ratings & Feedback Button */}
                <TouchableOpacity
                  onPress={() => setShowRatingsFeedback(true)}
                  style={{
                    backgroundColor: '#112486',
                    borderRadius: 12,
                    paddingVertical: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                    shadowColor: '#112486',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 8,
                    elevation: 4
                  }}
                >
                  <Text style={{ color: 'white', fontSize: 15, fontWeight: '600' }}>
                    Add Ratings & Feedback
                  </Text>
                </TouchableOpacity>

                {/* About the Owner Button */}
                <TouchableOpacity
                  onPress={() => router.push(`/wallet/ProjectOwner?project=${encodeURIComponent(item.title)}` as any)}
                  style={{
                    backgroundColor: '#cbd5e1',
                    borderRadius: 12,
                    paddingVertical: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Text style={{ color: '#112486', fontSize: 15, fontWeight: '600' }}>
                    About the Owner
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              // For Ongoing and Pending status - show 3 buttons
              <>
                {/* Invest Now Button */}
                <TouchableOpacity
                  onPress={() => router.push(`/wallet/InvestNow?project=${encodeURIComponent(item.title)}` as any)}
                  style={{
                    backgroundColor: '#112486',
                    borderRadius: 12,
                    paddingVertical: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                    shadowColor: '#112486',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 8,
                    elevation: 4
                  }}
                >
                  <Text style={{ color: 'white', fontSize: 15, fontWeight: '600' }}>
                    Invest Now
                  </Text>
                </TouchableOpacity>

                {/* Two Buttons Side by Side */}
                <View style={{
                  flexDirection: 'row',
                  gap: 12
                }}>
                  {/* About the Owner Button */}
                  <TouchableOpacity
                    onPress={() => router.push(`/wallet/ProjectOwner?project=${encodeURIComponent(item.title)}` as any)}
                    style={{
                      flex: 1,
                      backgroundColor: '#cbd5e1',
                      borderRadius: 12,
                      paddingVertical: 14,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Text style={{ color: '#112486', fontSize: 15, fontWeight: '600' }}>
                      About the Owner
                    </Text>
                  </TouchableOpacity>

                  {/* Schedule a Meeting Button */}
                  <TouchableOpacity
                    onPress={() => router.push(`/wallet/ScheduleMeeting?project=${encodeURIComponent(item.title)}` as any)}
                    style={{
                      flex: 1,
                      backgroundColor: '#cbd5e1',
                      borderRadius: 12,
                      paddingVertical: 14,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Text style={{ color: '#112486', fontSize: 15, fontWeight: '600' }}>
                      Schedule a Meeting
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}