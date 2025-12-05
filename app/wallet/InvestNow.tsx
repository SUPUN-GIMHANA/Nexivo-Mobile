import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView, TextInput, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';

export default function InvestNow() {
  const router = useRouter();
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [transactionId] = useState('INV-2025-0112');
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile'>('wallet');

  const walletBalance = 250000.00;
  const remainingBalance = 50000.00;

  const handleInvestNow = () => {
    // Show confirmation modal directly without validation
    setShowConfirmModal(true);
  };

  const handleConfirmInvestment = () => {
    setShowConfirmModal(false);
    setTimeout(() => {
      setShowSuccessModal(true);
    }, 300);
  };

  const handleViewHistory = () => {
    setShowSuccessModal(false);
    // Navigate to history page
    router.push('/history' as any);
  };

  const handleOk = () => {
    setShowSuccessModal(false);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#f3f4f6' }}>
          <TouchableOpacity onPress={router.back} style={{ marginRight: 12 }}>
            <ArrowLeft size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>Invest in EcoStay Resort</Text>
        </View>

        {/* Project Image */}
        <View style={{ paddingHorizontal: 16, marginTop: 8, marginBottom: 20 }}>
          <View style={{ width: '100%', height: 200, borderRadius: 16, overflow: 'hidden' }}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=400&fit=crop' }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Project Details */}
        <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 140 }}>Project :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>EcoStay Resort</Text>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 140 }}>Funding Goal :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>LKR 25,000,000</Text>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 140 }}>Expected ROI :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>12% annually</Text>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 140 }}>Duration :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>24 months</Text>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 140 }}>Location :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>Ella, Uva Province, Sri Lanka</Text>
          </View>
        </View>

        {/* Investment Amount */}
        <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', marginBottom: 12 }}>Investment Amount :</Text>
          <TextInput
            style={{
              backgroundColor: '#f9fafb',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 15,
              color: '#111827'
            }}
            placeholder="Enter Investment Amount"
            placeholderTextColor="#9ca3af"
            keyboardType="numeric"
            value={investmentAmount}
            onChangeText={setInvestmentAmount}
          />
        </View>

        {/* Payment & Balance Info */}
        <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 160 }}>Payment Method :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>digital Wallet</Text>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 160 }}>Investment Duration :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>24 Months</Text>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 160 }}>Wallet Balance :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>LKR {walletBalance.toFixed(2)}</Text>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 160 }}>Remaining Balance :</Text>
            <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>LKR {remainingBalance.toFixed(2)}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 32, gap: 12 }}>
          <TouchableOpacity
            onPress={router.back}
            style={{
              flex: 1,
              paddingVertical: 16,
              backgroundColor: '#fff',
              borderRadius: 8,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#1e40af'
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e40af' }}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleInvestNow}
            style={{
              flex: 1,
              paddingVertical: 16,
              backgroundColor: '#1e40af',
              borderRadius: 8,
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff' }}>Invest Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={setBottomNavActiveTab} />

      {/* Confirm Investment Modal - Updated to match image */}
      <Modal
        visible={showConfirmModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 0, width: '100%', maxWidth: 400, overflow: 'hidden' }}>
            {/* Project Image at Top */}
            <View style={{ width: '100%', height: 100 }}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=200&fit=crop' }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            </View>

            {/* Details Section */}
            <View style={{ padding: 24 }}>
              <View style={{ marginBottom: 20 }}>
                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Project :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>EcoStay Resort</Text>
                </View>

                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Owner :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>Cypso Hospitality (Pvt) Ltd</Text>
                </View>

                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Amount :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>LKR 100,000.00</Text>
                </View>

                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Estimated ROI :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>+LKR 12,000 annually</Text>
                </View>

                <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Duration :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>24 months</Text>
                </View>

                <View style={{ flexDirection: 'row' }}>
                  <Text style={{ fontSize: 15, color: '#374151', fontWeight: '600', width: 130 }}>Status :</Text>
                  <Text style={{ fontSize: 15, color: '#111827', flex: 1 }}>Pending Confirmation</Text>
                </View>
              </View>

              {/* Buttons */}
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity
                  onPress={() => setShowConfirmModal(false)}
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    backgroundColor: '#fff',
                    borderRadius: 8,
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#1e40af'
                  }}
                >
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#1e40af' }}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleConfirmInvestment}
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    backgroundColor: '#1e40af',
                    borderRadius: 8,
                    alignItems: 'center'
                  }}
                >
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#fff' }}>Confirm Investment</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 }}>
          <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 32, width: '100%', maxWidth: 400, alignItems: 'center' }}>
            {/* Success Icon */}
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#dcfce7', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 32, color: '#16a34a' }}>✓</Text>
            </View>

            {/* Success Message */}
            <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827', marginBottom: 8, textAlign: 'center' }}>
              Investment Successful!
            </Text>

            <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 24, textAlign: 'center' }}>
              Transaction ID : {transactionId}
            </Text>

            {/* Buttons */}
            <View style={{ flexDirection: 'row', gap: 12, width: '100%' }}>
              <TouchableOpacity
                onPress={handleViewHistory}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  backgroundColor: '#fff',
                  borderRadius: 8,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#1e40af'
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: '600', color: '#1e40af' }}>View History</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleOk}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  backgroundColor: '#1e40af',
                  borderRadius: 8,
                  alignItems: 'center'
                }}
              >
                <Text style={{ fontSize: 15, fontWeight: '600', color: '#fff' }}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}