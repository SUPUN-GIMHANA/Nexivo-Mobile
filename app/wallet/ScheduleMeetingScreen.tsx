import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Modal,
  Platform
} from 'react-native';
import { ArrowLeft, Calendar, Clock, ChevronDown, Video, Phone, Users } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
const _expoRouter: any = require('expo-router');
const useSearchParams: (() => Record<string, string | undefined>) | undefined = _expoRouter?.useSearchParams;
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';
import MeetingSuccessModal from './MeetingSuccessModal';

interface ScheduleMeetingScreenProps {
  onBack?: () => void;
  projectName?: string;
  ownerName?: string;
}

export default function ScheduleMeetingScreen({ onBack, projectName: propProjectName, ownerName: propOwnerName }: ScheduleMeetingScreenProps) {
  const router = useRouter();
  const params = useSearchParams ? useSearchParams() : ({} as Record<string, string | undefined>);
  
  // Use props if provided, otherwise fall back to route params
  const projectName = propProjectName || (params?.project ? decodeURIComponent(params.project) : 'EcoStay Resort');
  const ownerName = propOwnerName || (params?.owner ? decodeURIComponent(params.owner) : 'Cypso Hospitality Pvt Ltd');

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [meetingType, setMeetingType] = useState('');
  const [showMeetingTypeModal, setShowMeetingTypeModal] = useState(false);
  const [purposeMessage, setPurposeMessage] = useState('');
  const [meetWith, setMeetWith] = useState<'owner' | 'team'>('owner');
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile'>('wallet');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const meetingTypes = [
    { id: 1, label: 'Zoom', icon: 'zoom', color: '#2D8CFF' },
    { id: 2, label: 'Google Meet', icon: 'google-meet', color: '#00897B' },
    { id: 3, label: 'Voice Call', icon: 'voice-call', color: '#2D8CFF' },
    { id: 4, label: 'Physical Meeting', icon: 'physical', color: '#2D8CFF' }
  ];

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  const handleDateChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleTimeChange = (event: any, time?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (time) {
      setSelectedTime(time);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const handleConfirmMeeting = () => {
    // Temporarily removed validation for testing
    // if (!selectedDate || !selectedTime || !meetingType) {
    //   alert('Please fill in all required fields');
    //   return;
    // }
    console.log('Showing success modal...');
    // Show success modal
    setShowSuccessModal(true);
  };

  const handleOk = () => {
    setShowSuccessModal(false);
    handleBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <View style={{
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb'
      }}>
        <TouchableOpacity
          onPress={handleBack}
          style={{
            width: 40,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 16
          }}
        >
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: '#111827',
          flex: 1
        }}>
          Schedule a Meeting
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Project Image */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24, marginBottom: 24 }}>
          <Image
            source={require('../../assets/images/Rectangle 15.png')}
            style={{
              width: '100%',
              height: 160,
              borderRadius: 16,
              backgroundColor: '#e5e7eb'
            }}
            resizeMode="cover"
          />
        </View>

        {/* Form Fields */}
        <View style={{ paddingHorizontal: 24, gap: 20 }}>
          {/* Project Name */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Project Name :
            </Text>
            <View style={{
              backgroundColor: '#f3f4f6',
              paddingVertical: 14,
              paddingHorizontal: 16,
              borderRadius: 8
            }}>
              <Text style={{ fontSize: 14, color: '#111827' }}>
                {projectName}
              </Text>
            </View>
          </View>

          {/* Owner Name */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Owner Name :
            </Text>
            <View style={{
              backgroundColor: '#f3f4f6',
              paddingVertical: 14,
              paddingHorizontal: 16,
              borderRadius: 8
            }}>
              <Text style={{ fontSize: 14, color: '#111827' }}>
                {ownerName}
              </Text>
            </View>
          </View>

          {/* Select Date */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Select Date :
            </Text>
            <TouchableOpacity
              onPress={() => setShowDatePicker(true)}
              style={{
                backgroundColor: 'white',
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Text style={{
                fontSize: 14,
                color: selectedDate ? '#111827' : '#9ca3af'
              }}>
                {selectedDate ? formatDate(selectedDate) : 'Select date'}
              </Text>
              <Calendar size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Select Time */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Select Time :
            </Text>
            <TouchableOpacity
              onPress={() => setShowTimePicker(true)}
              style={{
                backgroundColor: 'white',
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Text style={{
                fontSize: 14,
                color: selectedTime ? '#111827' : '#9ca3af'
              }}>
                {selectedTime ? formatTime(selectedTime) : 'Select time'}
              </Text>
              <Clock size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Meeting Type */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Meeting Type :
            </Text>
            <TouchableOpacity
              onPress={() => setShowMeetingTypeModal(true)}
              style={{
                backgroundColor: 'white',
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Text style={{
                fontSize: 14,
                color: meetingType ? '#111827' : '#9ca3af'
              }}>
                {meetingType || 'Select meeting type'}
              </Text>
              <ChevronDown size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Purpose Message */}
          <View>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 8
            }}>
              Purpose Message :
            </Text>
            <TextInput
              multiline
              numberOfLines={4}
              value={purposeMessage}
              onChangeText={setPurposeMessage}
              placeholder="Add your meeting purpose or questions..."
              placeholderTextColor="#9ca3af"
              style={{
                backgroundColor: 'white',
                borderWidth: 1,
                borderColor: '#e5e7eb',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 14,
                color: '#111827',
                textAlignVertical: 'top',
                minHeight: 100
              }}
            />
          </View>

          {/* Who do you want to meet with? */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#111827',
              marginBottom: 12
            }}>
              Who do you want to meet with?
            </Text>

            {/* Project Owner Only */}
            <TouchableOpacity
              onPress={() => setMeetWith('owner')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12
              }}
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 2,
                borderColor: meetWith === 'owner' ? '#1e3a8a' : '#d1d5db',
                backgroundColor: 'white',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 10
              }}>
                {meetWith === 'owner' && (
                  <Text style={{
                    fontSize: 14,
                    color: '#1e3a8a',
                    fontWeight: 'bold',
                    lineHeight: 16
                  }}>✓</Text>
                )}
              </View>
              <Text style={{
                fontSize: 14,
                color: '#111827',
                fontWeight: meetWith === 'owner' ? '600' : '400'
              }}>
                Project Owner Only
              </Text>
            </TouchableOpacity>

            {/* Full Project Team */}
            <TouchableOpacity
              onPress={() => setMeetWith('team')}
              style={{
                flexDirection: 'row',
                alignItems: 'center'
              }}
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 2,
                borderColor: meetWith === 'team' ? '#1e3a8a' : '#d1d5db',
                backgroundColor: 'white',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 10
              }}>
                {meetWith === 'team' && (
                  <Text style={{
                    fontSize: 14,
                    color: '#1e3a8a',
                    fontWeight: 'bold',
                    lineHeight: 16
                  }}>✓</Text>
                )}
              </View>
              <Text style={{
                fontSize: 14,
                color: '#111827',
                fontWeight: meetWith === 'team' ? '600' : '400'
              }}>
                Full Project Team
              </Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Buttons */}
          <View style={{
            flexDirection: 'row',
            gap: 12,
            marginTop: 0,
            marginBottom: 24
          }}>
            <TouchableOpacity
              onPress={handleBack}
              style={{
                flex: 1,
                paddingVertical: 14,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#1e3a8a',
                alignItems: 'center'
              }}
            >
              <Text style={{
                fontSize: 15,
                fontWeight: '600',
                color: '#1e3a8a'
              }}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleConfirmMeeting}
              style={{
                flex: 1,
                paddingVertical: 14,
                borderRadius: 8,
                backgroundColor: '#1e3a8a',
                alignItems: 'center'
              }}
            >
              <Text style={{
                fontSize: 15,
                fontWeight: '600',
                color: 'white'
              }}>
                Confirm Meeting
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          minimumDate={new Date()}
        />
      )}

      {/* Time Picker Modal */}
      {showTimePicker && (
        <DateTimePicker
          value={selectedTime || new Date()}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
        />
      )}

      {/* Meeting Type Modal */}
      <Modal
        visible={showMeetingTypeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMeetingTypeModal(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setShowMeetingTypeModal(false)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end'
          }}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={{
              backgroundColor: 'white',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              paddingBottom: 40
            }}
          >
            {/* Modal Header */}
            <View style={{
              paddingVertical: 16,
              paddingHorizontal: 20,
              borderBottomWidth: 1,
              borderBottomColor: '#e5e7eb',
              alignItems: 'center'
            }}>
              <View style={{
                width: 40,
                height: 4,
                backgroundColor: '#d1d5db',
                borderRadius: 2,
                marginBottom: 12
              }} />
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#111827'
              }}>
                Select Your Meeting Type
              </Text>
            </View>

            {/* Meeting Type Options */}
            <View style={{ paddingVertical: 8 }}>
              {meetingTypes.map((type, index) => (
                <TouchableOpacity
                  key={type.id}
                  onPress={() => {
                    setMeetingType(type.label);
                    setShowMeetingTypeModal(false);
                  }}
                  style={{
                    paddingVertical: 16,
                    paddingHorizontal: 20,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottomWidth: index < meetingTypes.length - 1 ? 1 : 0,
                    borderBottomColor: '#f3f4f6'
                  }}
                >
                  <Text style={{
                    fontSize: 15,
                    color: '#111827',
                    fontWeight: '400'
                  }}>
                    {type.label}
                  </Text>
                  
                  {/* Icon */}
                  <View>
                    {type.icon === 'zoom' && (
                      <Text style={{ fontSize: 18, color: type.color }}>zoom</Text>
                    )}
                    {type.icon === 'google-meet' && (
                      <Image
                        source={require('../../assets/icons/Google meeting.png')}
                        style={{
                          width: 24,
                          height: 24
                        }}
                        resizeMode="contain"
                      />
                    )}
                    {type.icon === 'voice-call' && (
                      <Phone size={24} color={type.color} />
                    )}
                    {type.icon === 'physical' && (
                      <Users size={24} color={type.color} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Success Modal */}
      <MeetingSuccessModal
        visible={showSuccessModal}
        meetingType={meetingType || 'your'}
        date={selectedDate ? formatDate(selectedDate) : 'the selected date'}
        time={selectedTime ? formatTime(selectedTime) : 'the selected time'}
        onOk={handleOk}
      />

      {/* Bottom Navigation */}
      <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={setBottomNavActiveTab} />
    </SafeAreaView>
  );
}
