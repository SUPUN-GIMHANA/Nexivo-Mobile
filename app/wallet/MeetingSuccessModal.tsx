import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface MeetingSuccessModalProps {
  visible: boolean;
  meetingType: string;
  date: string;
  time: string;
  onOk: () => void;
}

export default function MeetingSuccessModal({ 
  visible, 
  meetingType, 
  date, 
  time, 
  onOk 
}: MeetingSuccessModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onOk}
    >
      <View style={{ 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        alignItems: 'center',
        paddingHorizontal: 40
      }}>
        <View style={{ 
          backgroundColor: 'white', 
          borderRadius: 16, 
          paddingVertical: 32,
          paddingHorizontal: 24,
          alignItems: 'center',
          width: '100%',
          maxWidth: 340
        }}>
          {/* Success Message */}
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 12,
            textAlign: 'center',
            lineHeight: 22
          }}>
            Your meeting request has been sent successfully!
          </Text>

          <Text style={{ 
            fontSize: 13, 
            color: '#6b7280',
            textAlign: 'center',
            marginBottom: 24,
            lineHeight: 18
          }}>
            The project owner will respond with confirmation shortly
          </Text>

          {/* OK Button with Gradient */}
          <TouchableOpacity
            onPress={onOk}
            style={{
              width: '100%',
              overflow: 'hidden',
              borderRadius: 8
            }}
          >
            <LinearGradient
              colors={['#112486', '#4B60CE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingVertical: 14,
                alignItems: 'center',
                borderRadius: 8
              }}
            >
              <Text style={{ 
                color: 'white', 
                fontSize: 15, 
                fontWeight: '600'
              }}>
                OK
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
