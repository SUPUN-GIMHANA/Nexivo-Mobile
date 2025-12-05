
import React from 'react';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Switch, Modal, Pressable } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

export default function BankWithdrawal() {
  const router = useRouter();
  const handleBack = () => router.back();

  const [amount, setAmount] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [bankName, setBankName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [saveDetails, setSaveDetails] = useState(false);
  const [showBankList, setShowBankList] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const banks = [
    'Bank of Ceylon',
    'Commercial Bank',
    'Sampath Bank',
    'Hatton National Bank',
    'Nations Trust Bank',
    'DFCC Bank',
    'Seylan Bank',
    'Union Bank'
  ];

  const handleSubmit = () => {
    console.log('Opening modal...');
    setShowModal(true);
  };

  const handleConfirmSubmit = () => {
    console.log('Submitting withdrawal...');
    // Add your withdrawal submission logic here
    setShowModal(false);
    // You can navigate or show success message here
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, backgroundColor: '#f9fafb' }}>
        <TouchableOpacity onPress={handleBack} style={{ marginRight: 16 }}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', flex: 1, textAlign: 'center', marginRight: 40 }}>Bank Withdrawal</Text>
      </View>

      {/* Content */}
      <ScrollView style={{ paddingHorizontal: 16 }}>
        {/* Top Section with Icons */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, color: '#000', lineHeight: 20 }}>
              Enter your bank details and{'\n'}withdrawal amount
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <View style={{ width: 40, height: 24, backgroundColor: '#e0f2fe', borderRadius: 4, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ width: 28, height: 16, borderWidth: 2, borderColor: '#3b82f6', borderRadius: 12 }} />
            </View>
            <View style={{ width: 44, height: 28, backgroundColor: '#fb923c', borderRadius: 4, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>VISA</Text>
            </View>
          </View>
        </View>

        {/* Amount Section */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 12 }}>Enter Amount to Withdraw</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderRadius: 8 }}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#22c55e" style={{ marginRight: 12 }}>
              <Path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              <Path d="M3 5v14a2 2 0 0 0 2 2h16v-5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              <Path d="M18 12a2 2 0 0 0 0 4h4v-4Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <TextInput
              value={amount}
              onChangeText={setAmount}
              placeholder="••••••••••••••"
              placeholderTextColor="#9ca3af"
              style={{ flex: 1, fontSize: 14, color: '#000' }}
            />
            <Text style={{ fontWeight: '600', color: '#000', marginLeft: 8 }}>LKR</Text>
          </View>
          <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 8, fontStyle: 'italic' }}>Minimum withdraw amount LKR. 100</Text>
        </View>

        {/* Account Holder Name */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 12 }}>Account Holder Name</Text>
          <TextInput
            value={accountHolder}
            onChangeText={setAccountHolder}
            placeholder="Enter account holder name"
            placeholderTextColor="#9ca3af"
            style={{ width: '100%', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderRadius: 8, fontSize: 14, color: '#000' }}
          />
        </View>

        {/* Bank Name */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 12 }}>Bank Name</Text>
          <TouchableOpacity onPress={() => setShowBankList(!showBankList)} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderRadius: 8 }}>
            <Text style={{ fontSize: 14, color: bankName ? '#000' : '#9ca3af' }}>{bankName || 'Select your bank name'}</Text>
            <View style={{ width: 32, height: 32, backgroundColor: '#2563eb', borderRadius: 16, alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#fff">
                <Path d="M9 5l7 7-7 7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </TouchableOpacity>

          {showBankList && (
            <View style={{ marginTop: 8, backgroundColor: '#fff', borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 }}>
              {banks.map((bank, index) => (
                <TouchableOpacity
                  key={bank}
                  onPress={() => {
                    setBankName(bank);
                    setShowBankList(false);
                  }}
                  style={{ paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: index < banks.length - 1 ? 1 : 0, borderBottomColor: '#f3f4f6' }}
                >
                  <Text style={{ fontSize: 14, color: '#000' }}>{bank}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Branch Name */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 12 }}>Branch Name</Text>
          <TextInput
            value={branchName}
            onChangeText={setBranchName}
            placeholder="Enter your branch name"
            placeholderTextColor="#9ca3af"
            style={{ width: '100%', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderRadius: 8, fontSize: 14, color: '#000' }}
          />
        </View>

        {/* Account Number */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#000', marginBottom: 12 }}>Account Number</Text>
          <TextInput
            value={accountNumber}
            onChangeText={setAccountNumber}
            placeholder="•••• •••• •••• ••••"
            placeholderTextColor="#9ca3af"
            style={{ width: '100%', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderRadius: 8, fontSize: 14, color: '#000' }}
          />
        </View>

        {/* Save Details Section */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <Switch 
              value={saveDetails} 
              onValueChange={setSaveDetails}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={saveDetails ? '#2563eb' : '#f3f4f6'}
              style={{ marginRight: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#000', marginBottom: 4 }}>
                Save this details for future withdrawal
              </Text>
              <Text style={{ fontSize: 12, color: '#9ca3af' }}>
                Your bank details will be stored securely 🔒
              </Text>
            </View>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          onPress={handleSubmit}
          style={{ width: '100%', paddingVertical: 16, backgroundColor: '#1e3a8a', borderRadius: 8, alignItems: 'center', marginBottom: 32 }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#fff' }}>Submit Withdrawal Request</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Confirmation Modal */}
      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable 
          style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.8)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 }}
          onPress={() => setShowModal(false)}
        >
          <Pressable 
            style={{ backgroundColor: '#fff', borderRadius: 16, paddingVertical: 20, paddingHorizontal: 24, width: '92%', maxWidth: 420, alignItems: 'center' }}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Modal Content */}
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 8, textAlign: 'center' }}>
              Withdrawal Request Submitted
            </Text>
            
            <Text style={{ fontSize: 11, color: '#9ca3af', marginBottom: 16, textAlign: 'center', lineHeight: 16 }}>
              Your withdrawal is being processed. You will receive a notification once it's completed
            </Text>

            {/* Buttons */}
            <View style={{ flexDirection: 'row', gap: 12, width: '100%' }}>
              <TouchableOpacity 
                onPress={() => setShowModal(false)}
                style={{ flex: 0.8, paddingVertical: 8, backgroundColor: '#fff', borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#d1d5db' }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#1e3a8a' }}>Done</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => {
                  setShowModal(false);
                  // Navigate to withdrawal history
                  router.push('/wallet/WithdrawalHistoryScreenProps' as any);
                }}
                style={{ flex: 1.4, paddingVertical: 8, backgroundColor: '#1e3a8a', borderRadius: 8, alignItems: 'center' }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#fff' }}>View Withdrawal History</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}