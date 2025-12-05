import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  ScrollView
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface RatingsFeedbackScreenProps {
  onBack: () => void;
}

export default function RatingsFeedbackScreen({ onBack }: RatingsFeedbackScreenProps) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleOk = () => {
    setShowSuccessModal(false);
    onBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ 
          paddingHorizontal: 20, 
          paddingTop: 16, 
          paddingBottom: 16, 
          backgroundColor: '#ffffff',
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            onPress={onBack}
            style={{ 
              width: 40, 
              height: 40, 
              justifyContent: 'center', 
              alignItems: 'flex-start' 
            }}
          >
            <ChevronLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: '600', 
            color: '#000',
            flex: 1,
            textAlign: 'center',
            marginRight: 40
          }}>
            Ratings & feedback
          </Text>
        </View>

        {/* Content */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          {/* Add Rating Section */}
          <View style={{ marginBottom: 30 }}>
            <Text style={{ 
              fontSize: 16, 
              fontWeight: '600', 
              color: '#000',
              marginBottom: 15
            }}>
              Add Rating :
            </Text>
            
            {/* Star Rating */}
            <View style={{ 
              flexDirection: 'row', 
              justifyContent: 'flex-end',
              gap: 8
            }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setRating(star)}
                  activeOpacity={0.7}
                >
                  <Text style={{ 
                    fontSize: 32,
                    color: star <= rating ? '#FF9500' : '#D1D5DB'
                  }}>
                    {star <= rating ? '★' : '★'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Add Feedback Section */}
          <View style={{ marginBottom: 30 }}>
            <Text style={{ 
              fontSize: 16, 
              fontWeight: '600', 
              color: '#000',
              marginBottom: 15
            }}>
              Add Feedback :
            </Text>
            
            {/* Feedback Input */}
            <TextInput
              style={{
                backgroundColor: '#E5E5E5',
                borderRadius: 12,
                padding: 16,
                height: 120,
                textAlignVertical: 'top',
                fontSize: 14,
                color: '#000'
              }}
              placeholder="Add your feedback.."
              placeholderTextColor="#999"
              multiline
              numberOfLines={5}
              value={feedback}
              onChangeText={setFeedback}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              backgroundColor: '#112486',
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: 'center',
              marginTop: 10
            }}
            activeOpacity={0.8}
          >
            <Text style={{ 
              color: '#ffffff', 
              fontSize: 16, 
              fontWeight: '600' 
            }}>
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={{ 
          flex: 1, 
          backgroundColor: 'rgba(0, 0, 0, 0.5)', 
          justifyContent: 'center', 
          alignItems: 'center',
          paddingHorizontal: 40
        }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 30,
            width: '100%',
            maxWidth: 350,
            alignItems: 'center'
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '500',
              color: '#000',
              textAlign: 'center',
              marginBottom: 25
            }}>
              Your response was submitted
            </Text>

            <TouchableOpacity
              onPress={handleOk}
              style={{
                borderRadius: 8,
                overflow: 'hidden',
                minWidth: 100
              }}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#112486', '#4B60CE']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 40,
                  alignItems: 'center',
                  borderRadius: 8
                }}
              >
                <Text style={{ 
                  color: '#ffffff', 
                  fontSize: 14, 
                  fontWeight: '600' 
                }}>
                  OK
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
