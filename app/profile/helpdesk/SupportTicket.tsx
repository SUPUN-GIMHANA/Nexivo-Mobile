import React, { useState } from 'react';
import { ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import ImageUploadComponent from 'components/ImageUploadComponent';
import { useRouter } from 'expo-router';
import BackComponent from 'components/BackComponent';
import ContactInputComponent from 'components/ContactInputComponent';
import InputComponent from 'components/InputComponent';
import DropdownComponent from 'components/DropdownComponent';
import { ISSUE_CATEGORIES } from 'data/IssueCategory';
import SuccessModal from 'components/SuccessModal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function SupportTicket() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneCode, setPhoneCode] = useState('+94');
  const [issueCategory, setIssueCategory] = useState('');
  const [description, setDescription] = useState('');
  const [screenshot, setScreenshot] = useState<any>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const router = useRouter();

  const handleSubmit = () => {
    // Add your submit logic here
    console.log({
      fullName,
      email,
      phone,
      phoneCode,
      issueCategory,
      description,
      screenshot,
    });
    setShowSuccessModal(true);
  };

  function handleBack(): void {
    router.replace('/profile/helpdesk/HelpDeskMain');
  }

  const handleSuccessModalClose = (): void => {
    setShowSuccessModal(false);
    router.replace('/profile/helpdesk/HelpDeskMain');
  };

  return (
    <SafeAreaView style={{ flex: 1 }} className={'bg-gray-50'}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView
        style={{ flex: 1, backgroundColor: '#FFFFFF' }}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        bounces={false} // iOS: disable bounce if you don't want pull-down
        overScrollMode="never" // Android: disable overscroll glow
      >
        {/* Header (3-column layout) */}
        <View className={'bg-gray-50'}>
          <View
            style={{
              height: 60,
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
            }}>
            {/* Back Button - Left aligned */}
            <View
              style={{
                position: 'absolute',
                left: 13,
                top: -60,
                bottom: 0,
                justifyContent: 'center',
                zIndex: 11,
              }}>
              <BackComponent onBackClick={handleBack} label={''} />
            </View>

            {/* Centered Title */}
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>Support Ticket</Text>
            </View>
          </View>
        </View>

        <View
          style={{
            backgroundColor: '#f9fafb',
            minHeight: '100%',
            paddingHorizontal: 16,
            paddingTop: 16,
          }}>
          {/* Full Name */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '500', color: '#374151' }}>
              Full Name
            </Text>
            <InputComponent
              label=""
              placeholder="Enter your Full Name"
              validate="TEXT"
              value={fullName}
              onValueChange={(val: string) => setFullName(val)}
            />
          </View>

          {/* Email */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '500', color: '#374151' }}>
              Email
            </Text>
            <InputComponent
              label=""
              placeholder="Enter your email here"
              validate="EMAIL"
              value={email}
              onValueChange={(val: string) => setEmail(val)}
            />
          </View>

          {/* Mobile */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '500', color: '#374151' }}>
              Mobile
            </Text>
            <ContactInputComponent
              label=""
              placeholder="Enter your phone number"
              value={phone}
              onValueChange={({ phone: p, code }) => {
                setPhone(p);
                setPhoneCode(code);
              }}
            />
          </View>

          {/* Issue Category */}
          <View style={{ marginBottom: 16 }}>
            <DropdownComponent
              label="Issue Category"
              placeholder="Select an issue category"
              value={issueCategory}
              options={ISSUE_CATEGORIES}
              onValueChange={(val) => setIssueCategory(val)}
            />
          </View>

          {/* Description */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 8, fontSize: 15, fontWeight: '500', color: '#374151' }}>
              Description
            </Text>
            <TextInput
              style={{
                height: 128,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                backgroundColor: '#FFFFFF',
                paddingHorizontal: 12,
                paddingVertical: 12,
                fontSize: 16,
                color: '#111827',
              }}
              placeholder="Describe your issue"
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
          </View>

          {/* Upload Screenshot */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ marginBottom: 8, fontSize: 15, fontWeight: '500', color: '#374151' }}>
              Upload Screenshot (optional)
            </Text>
            <View
              style={{
                alignItems: 'center',
                borderRadius: 12,
                borderWidth: 1,
                borderStyle: 'dashed',
                borderColor: '#D1D5DB',
                backgroundColor: '#FFFFFF',
                paddingVertical: 2,
              }}>
              <Text style={{ marginBottom: 8, fontSize: 12, color: '#9CA3AF' }}>
                10.0 MB maximum file size
              </Text>
              <ImageUploadComponent
                maxSize="10"
                value={screenshot}
                onValueChange={(image) => setScreenshot(image)}
                buttonText="Upload Image"
                variant="compact"
              />
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            className="mb-6 overflow-hidden rounded-xl shadow-lg"
            style={{ shadowColor: '#112486', shadowOpacity: 0.15, shadowRadius: 8 }}>
            <LinearGradient
              colors={['#112486', '#4B60CE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="items-center py-4">
              <Text
                style={{ textAlign: 'center', fontSize: 18, fontWeight: '700', color: '#FFFFFF' }}>
                Submit Ticket
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <SuccessModal
        visible={showSuccessModal}
        message="Your information has been saved"
        subText="Our Support team will contact you soon"
        onClose={handleSuccessModalClose}
        buttonText="OK"
      />
    </SafeAreaView>
  );
}
