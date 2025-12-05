import React, { useState } from 'react';
import { View, Text, TextInput,ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch
} from 'react-native';
import { ArrowLeft, Wallet } from 'lucide-react-native';
import QuickSummaryScreen from './QuickSummaryScreen'; // Import the summary screen
import TopUpSuccessModal from './TopUpSuccessModal';

interface CreditCardTopUpScreenProps {
  onBack: () => void;
  onNavigateToWallet?: () => void;
}

export default function CreditCardTopUpScreen({ onBack, onNavigateToWallet }: CreditCardTopUpScreenProps) {
  const [amount, setAmount] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleTopUpNow = () => {
    if (amount && parseFloat(amount) >= 100) {
      setShowSummary(true);
    } else {
      alert('Please enter minimum amount of LKR 100');
    }
  };

  const handleConfirmTopUp = () => {
    setShowSummary(false);
    setShowSuccessModal(true);
  };

  const handleViewWallet = () => {
    setShowSuccessModal(false);
    setAmount('');
    if (onNavigateToWallet) {
      onNavigateToWallet(); // Navigate back to main wallet screen
    } else {
      onBack(); // Fallback to just going back
    }
  };

  const handleMakeAnother = () => {
    setShowSuccessModal(false);
    setAmount('');
    setSaveCard(false);
    // Stay on the current screen (TopUpScreen) for another top-up
  };

  const handleBackFromSummary = () => {
    setShowSummary(false);
  };

  // Show Quick Summary Screen if active
  if (showSummary) {
    return (
      <QuickSummaryScreen
        onBack={handleBackFromSummary}
        onConfirm={handleConfirmTopUp}
        amount={amount}
        paymentMethod="Debit Card"
      />
    );
  }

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
          onPress={onBack}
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
          fontSize: 20, 
          fontWeight: 'bold', 
          color: '#111827',
          flex: 1
        }}>
          Credit/Debit Card
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Security Notice */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 24
          }}>
            <View style={{ flex: 1 }}>
              <Text style={{ 
                fontSize: 14, 
                color: '#111827',
                marginBottom: 4
              }}>
                Your transaction is protected.
              </Text>
              <Text style={{ 
                fontSize: 14, 
                color: '#6b7280'
              }}>
                Please use a valid card for top-up
              </Text>
            </View>
            
            {/* Card Logos */}
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center',
              marginLeft: 16
            }}>
              {/* Mastercard */}
              <View style={{
                width: 40,
                height: 28,
                marginRight: 8,
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <View style={{ flexDirection: 'row' }}>
                  <View style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: '#eb001b'
                  }} />
                  <View style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: '#f79e1b',
                    marginLeft: -9
                  }} />
                </View>
              </View>
              
              {/* VISA */}
              <View style={{
                width: 40,
                height: 28,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#1e3a8a',
                borderRadius: 4,
                paddingHorizontal: 8
              }}>
                <Text style={{ 
                  fontSize: 12, 
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  VISA
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Enter Amount Section */}
        <View style={{ paddingHorizontal: 24, marginTop: 8 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 16
          }}>
            Enter Amount to Top Up
          </Text>

          {/* Amount Input Card */}
          <View style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            marginBottom: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2
          }}>
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center',
              borderBottomWidth: 1,
              borderBottomColor: '#e5e7eb',
              paddingBottom: 12
            }}>
              {/* Wallet Icon */}
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: '#d1fae5',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16
              }}>
                <Wallet size={24} color="#10b981" />
              </View>

              {/* Amount Input */}
              <TextInput
                value={amount}
                onChangeText={setAmount}
                placeholder="Enter amount"
                keyboardType="numeric"
                style={{ 
                  flex: 1,
                  fontSize: 18,
                  fontWeight: '600',
                  color: '#111827',
                }}
                placeholderTextColor="#d1d5db"
              />

              {/* Currency */}
              <Text style={{ 
                fontSize: 16,
                fontWeight: '600',
                color: '#6b7280',
                marginLeft: 12
              }}>
                LKR
              </Text>
            </View>
          </View>

          {/* Minimum Amount Text */}
          <Text style={{ 
            fontSize: 13, 
            color: '#6b7280',
            fontStyle: 'italic',
            marginTop: 8,
            marginLeft: 4
          }}>
            Minimum top-up amount LKR. 100
          </Text>
        </View>

        {/* Save Card Toggle */}
        <View style={{ paddingHorizontal: 24, marginTop: 32, marginBottom: 24 }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2
          }}>
            <View style={{ flex: 1, marginRight: 16 }}>
              <Text style={{ 
                fontSize: 15, 
                fontWeight: '600', 
                color: '#111827',
                marginBottom: 4
              }}>
                Save this card for future payments
              </Text>
              <Text style={{ 
                fontSize: 13, 
                color: '#9ca3af'
              }}>
                Your card details will be stored securely 🔒
              </Text>
            </View>
            
            <Switch
              value={saveCard}
              onValueChange={setSaveCard}
              trackColor={{ false: '#e5e7eb', true: '#93c5fd' }}
              thumbColor={saveCard ? '#3b82f6' : '#f3f4f6'}
              ios_backgroundColor="#e5e7eb"
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={{ 
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingVertical: 16,
        paddingBottom: 32,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb'
      }}>
        <TouchableOpacity
          onPress={handleTopUpNow}
          style={{
            backgroundColor: '#1e3a8a',
            paddingVertical: 16,
            borderRadius: 16,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4
          }}
        >
          <Text style={{ 
            fontSize: 16, 
            fontWeight: 'bold',
            color: 'white'
          }}>
            Top Up Now
          </Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <TopUpSuccessModal
        visible={showSuccessModal}
        amount={amount}
        onViewWallet={handleViewWallet}
        onMakeAnother={handleMakeAnother}
      />
    </SafeAreaView>
  );
}