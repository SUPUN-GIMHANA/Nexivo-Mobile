import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch
} from 'react-native';
import { ArrowLeft, Wallet } from 'lucide-react-native';
import TopUpSuccessModal from './TopUpSuccessModal';

interface CardDetailsScreenProps {
  onBack: () => void;
  onNavigateToWallet?: () => void;
}

export default function CardDetailsScreen({ onBack, onNavigateToWallet }: CardDetailsScreenProps) {
  const [amount, setAmount] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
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
    if (onNavigateToWallet) {
      onNavigateToWallet(); // Navigate back to main wallet screen
    } else {
      onBack(); // Fallback to just going back
    }
  };

  const handleMakeAnother = () => {
    setShowSuccessModal(false);
    // Reset form
    setAmount('');
    setCardHolderName('');
    setCardNumber('');
    setExpiryDate('');
    setCvv('');
    setSaveCard(false);
    // Stay on TopUpScreen for another top-up
  };

  // Quick Summary Screen Component
  const QuickSummaryScreen: React.FC<{
    onBack: () => void;
    amount: string;
    paymentMethod: string;
    onConfirm: () => void;
  }> = ({ onBack, amount, paymentMethod, onConfirm }) => {
    const serviceFee = 0.00;
    const total = parseFloat(amount) + serviceFee;

    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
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
            fontSize: 18,
            fontWeight: '700',
            color: '#111827'
          }}>
            Quick Summary
          </Text>
        </View>

        {/* Summary Details */}
        <View style={{ padding: 24 }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2
          }}>
            {/* Amount Row */}
            <View style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between',
              marginBottom: 20
            }}>
              <Text style={{ fontSize: 15, color: '#111827' }}>Amount :</Text>
              <Text style={{ 
                fontSize: 15,
                color: '#6b7280',
                fontStyle: 'italic'
              }}>
                LKR {parseFloat(amount).toFixed(2)}
              </Text>
            </View>

            {/* Payment Method Row */}
            <View style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between',
              marginBottom: 20
            }}>
              <Text style={{ fontSize: 15, color: '#111827' }}>Payment Method :</Text>
              <Text style={{ 
                fontSize: 15, 
                color: '#6b7280',
                fontStyle: 'italic'
              }}>
                {paymentMethod}
              </Text>
            </View>

            {/* Service Fee Row */}
            <View style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between',
              marginBottom: 20
            }}>
              <Text style={{ fontSize: 15, color: '#111827' }}>Service Fee :</Text>
              <Text style={{ 
                fontSize: 15, 
                color: '#6b7280',
                fontStyle: 'italic'
              }}>
                LKR {serviceFee.toFixed(2)}
              </Text>
            </View>

            {/* Total Row */}
            <View style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between',
              paddingTop: 20,
              borderTopWidth: 1,
              borderTopColor: '#e5e7eb'
            }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#111827' }}>Total :</Text>
              <Text style={{ 
                fontSize: 15, 
                fontWeight: '600',
                color: '#6b7280',
                fontStyle: 'italic'
              }}>
                LKR {total.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Button */}
        <View style={{ 
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'white',
          paddingHorizontal: 24,
          paddingVertical: 16,
          paddingBottom: 32,
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb'
        }}>
          <TouchableOpacity
            onPress={onConfirm}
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
      </SafeAreaView>
    );
  };

  // Show Quick Summary if active
  if (showSummary) {
    return (
      <QuickSummaryScreen 
        onBack={() => setShowSummary(false)} 
        amount={amount}
        paymentMethod="Debit Card"
        onConfirm={handleConfirmTopUp}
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
                placeholder="*************"
                keyboardType="numeric"
                style={{ 
                  flex: 1,
                  fontSize: 18,
                  fontWeight: '600',
                  color: '#111827',
                  letterSpacing: 2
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

        {/* Card Holder Name */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 12
          }}>
            Card Holder Name
          </Text>
          <TextInput
            value={cardHolderName}
            onChangeText={setCardHolderName}
            placeholder="Enter card holder name"
            style={{
              backgroundColor: 'white',
              borderRadius: 12,
              padding: 16,
              fontSize: 15,
              color: '#111827',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2
            }}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Card Number */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 12
          }}>
            Card Number
          </Text>
          <TextInput
            value={cardNumber}
            onChangeText={setCardNumber}
            placeholder="•••• •••• •••• ••••"
            keyboardType="numeric"
            maxLength={19}
            style={{
              backgroundColor: 'white',
              borderRadius: 12,
              padding: 16,
              fontSize: 15,
              color: '#111827',
              letterSpacing: 2,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2
            }}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Expire Date and CVV */}
        <View style={{ 
          paddingHorizontal: 24, 
          marginTop: 24,
          flexDirection: 'row',
          justifyContent: 'space-between'
        }}>
          {/* Expire Date */}
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={{ 
              fontSize: 16, 
              fontWeight: '600', 
              color: '#111827',
              marginBottom: 12
            }}>
              Expire Date
            </Text>
            <TextInput
              value={expiryDate}
              onChangeText={setExpiryDate}
              placeholder="MM/YY"
              keyboardType="numeric"
              maxLength={5}
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: 16,
                fontSize: 15,
                color: '#111827',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 2
              }}
              placeholderTextColor="#9ca3af"
            />
          </View>

          {/* CVV */}
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ 
              fontSize: 16, 
              fontWeight: '600', 
              color: '#111827',
              marginBottom: 12
            }}>
              CVV
            </Text>
            <TextInput
              value={cvv}
              onChangeText={setCvv}
              placeholder="•••"
              keyboardType="numeric"
              maxLength={3}
              secureTextEntry
              style={{
                backgroundColor: 'white',
                borderRadius: 12,
                padding: 16,
                fontSize: 15,
                color: '#111827',
                letterSpacing: 4,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 2
              }}
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Name On Card */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 12
          }}>
            Name On Card
          </Text>
          <TextInput
            value={nameOnCard}
            onChangeText={setNameOnCard}
            placeholder="Peoples Bank"
            style={{
              backgroundColor: 'white',
              borderRadius: 12,
              padding: 16,
              fontSize: 15,
              color: '#111827',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2
            }}
            placeholderTextColor="#9ca3af"
          />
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