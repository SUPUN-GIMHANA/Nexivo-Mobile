import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ChevronRight, Clock, Mail, Phone } from 'lucide-react-native';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import InputComponent from 'components/InputComponent';
import ContactInputComponent from 'components/ContactInputComponent';
import DropdownComponent from 'components/DropdownComponent';
import { FEEDBACK_TYPES } from 'data/FeedbackTypes';
import { RELEATED_SECTION } from 'data/RelatedSection';
import SuccessModal from 'components/SuccessModal';
import ImageUploadComponent from 'components/ImageUploadComponent';
import { LinearGradient } from 'expo-linear-gradient';

interface ReportFeedbackScreenProps {
  onBack?: () => void;
}

export default function ReportFeedbackScreen({ onBack }: ReportFeedbackScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneCode, setPhoneCode] = useState('+94');
  const [feedbackType, setFeedbackType] = useState('');
  const [relatedSection, setRelatedSection] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [screenshot, setScreenshot] = useState(null);
  const router = useRouter();

  const handleSubmit = () => {
    // Handle form submission
    setShowSuccessModal(true);
  };

  const handleSuccessOk = () => {
    setShowSuccessModal(false);
    // Use router to navigate back instead of onBack prop
    router.replace('/profile/ProfileScreen');
  };

  function handleBack(): void {
    router.replace('../../profile/ProfileScreen');
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-gray-100"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

      <ScrollView
        className="flex-1 px-3.5 py-3.5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 35 }}
        bounces={false} // iOS: disable bounce if you don't want pull-down
        overScrollMode="never" // Android: disable overscroll glow
      >
        {/* Header */}
        <View className="flex items-center px-2 py-1">
          <BackComponent onBackClick={handleBack} label={''} />
          <Text className="top-[-7.5vh] text-lg font-semibold text-black" style={{ fontSize: 20 }}>
            Reports and Feedback
          </Text>
        </View>
        <View className="flex-1 px-3 pt-3" style={{ position: 'relative', top: -44 }}>
          {/* Description Text */}
          <Text className="mb-5 mt-1.5 text-sm leading-5 text-gray-600">
            Help us improve The Investor experience. You can send your thoughts, report bugs, or
            flag suspicious projects.
          </Text>

          {/* Full Name */}
          <View className="mb-4">
            <InputComponent
              label="Full Name"
              placeholder="Enter your Full Name"
              validate="TEXT"
              value={fullName}
              onValueChange={(val: string) => setFullName(val)}
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <InputComponent
              label="Email"
              placeholder="Enter your email here"
              validate="EMAIL"
              value={email}
              onValueChange={(val: string) => setEmail(val)}
            />
          </View>

          {/* Mobile */}
          <View className="mb-4">
            <ContactInputComponent
              label="Mobile"
              placeholder="Enter your phone number"
              value={phone}
              onValueChange={({ phone, code }) => {
                setPhone(phone);
                setPhoneCode(code);
              }}
            />
          </View>

          {/* Feedback Type */}
          <View className="mb-4">
            <DropdownComponent
              label="Feedback Type"
              placeholder="Select feedback type"
              value={feedbackType}
              options={FEEDBACK_TYPES}
              onValueChange={setFeedbackType}
            />
          </View>

          {/* Select Related Section */}
          <View className="mb-4">
            <DropdownComponent
              label=" Select Related Section"
              placeholder=" Select Related Section"
              value={relatedSection}
              options={RELEATED_SECTION}
              onValueChange={setRelatedSection}
            />
          </View>

          {/* Subject / Title */}
          <View className="mb-4">
            <InputComponent
              label=" Subject / Title"
              placeholder="Enter your subject or title here"
              validate="TEXT"
              value={subject}
              onValueChange={(val: string) => setSubject(val)}
            />
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className="mb-2 text-xl font-medium text-gray-500">Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your issue"
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              className="h-[140px] rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px] text-gray-900"
            />
          </View>

          {/* Upload Screenshot */}
          <View className="mb-4">
            <Text className="mb-2 font-medium text-gray-700 text-x">
              Upload Screenshot (optional)
            </Text>
            <View className="items-center py-1 border border-gray-300 rounded-lg">
              <Text className="mb-3 text-xs text-gray-400">10.0 MB maximum file size</Text>
              <ImageUploadComponent
                maxSize="5"
                value={screenshot}
                onValueChange={(image) => setScreenshot(image)}
                buttonText="Upload Screenshot"
                variant="compact"
              />
            </View>
          </View>

          {/* Submit Button: centered, narrower, taller for better touch target */}
          <TouchableOpacity
            onPress={handleSubmit}
            activeOpacity={0.8}
            className="mb-6 rounded-2xl overflow-hidden shadow-md shadow-[#112486]/40"
            style={{ alignSelf: 'center', width: '60%' }}
          >
            <LinearGradient
              colors={['#112486', '#4B60CE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ height: 64, alignItems: 'center', justifyContent: 'center', borderRadius: 16 }}
            >
              <Text className="text-lg font-semibold tracking-wide text-white">Submit</Text>
            </LinearGradient>
          </TouchableOpacity>




          {/* Contact & Support Links */}
          <View className="mb-8">
            <Text className="mb-4 text-base font-bold text-gray-900">Contact & Support Links</Text>

            {/* Hotline */}
            <View className="flex-row items-center mb-3">
              <Phone size={18} color="#111827" />
              <Text className="ml-2.5 text-sm text-gray-500">
                Hotline: <Text className="text-gray-900">+94 112 345 678</Text>
              </Text>
            </View>

            {/* Email */}
            <View className="flex-row items-center mb-3">
              <Mail size={18} color="#111827" />
              <Text className="ml-2.5 text-sm text-gray-500">
                Email: <Text className="text-gray-900">support@theinvestor.lk</Text>
              </Text>
            </View>

            {/* Support Hours */}
            <View className="flex-row items-center">
              <Clock size={18} color="#111827" />
              <Text className="ml-2.5 text-sm text-gray-500">
                Support Hours:{' '}
                <Text className="text-gray-900">Monday - Friday | 9:00 AM - 6:00 PM</Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <SuccessModal
        visible={showSuccessModal}
        message="Your request has been saved"
        subText="Our support team will contact you soon"
        onClose={handleSuccessOk}
        buttonText="OK"
      />
    </KeyboardAvoidingView>
  );
}
