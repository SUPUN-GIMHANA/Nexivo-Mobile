import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { ArrowLeft, ChevronRight, CreditCard } from 'lucide-react-native';
import CreditCardTopUpScreen from './CreditCardTopUpScreen';
import CardDetailsScreen from './CardDetailsScreen';

interface PaymentMethod {
  id: number;
  type: 'saved' | 'other';
  title: string;
  subtitle?: string;
  cardNumber?: string;
  icon: string;
  showCardLogos?: boolean;
}

interface TopUpScreenProps {
  onBack: () => void;
}

export default function TopUpScreen({ onBack }: TopUpScreenProps) {
  const [showCreditCard, setShowCreditCard] = useState(false);
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [showQuickSummary, setShowQuickSummary] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState('1000');

  const paymentMethods: PaymentMethod[] = [
    {
      id: 1,
      type: 'saved',
      title: '4758 02** **** 5689',
      subtitle: 'Udara Sampath',
      icon: 'visa',
      cardNumber: '4758 02** **** 5689'
    },
    {
      id: 2,
      type: 'other',
      title: 'Credit/Debit Card',
      subtitle: 'Credit/Debit Card',
      icon: 'card',
      showCardLogos: true
    }
  ];

  const savedMethods = paymentMethods.filter(m => m.type === 'saved');
  const otherMethods = paymentMethods.filter(m => m.type === 'other');

  // Show Card Details Screen if active (for Visa card)
  if (showCardDetails) {
    return <CreditCardTopUpScreen onBack={() => setShowCardDetails(false)} onNavigateToWallet={onBack} />;
  }

  // Show Credit Card Screen if active (for other cards)
  if (showCreditCard) {
    return <CardDetailsScreen onBack={() => setShowCreditCard(false)} onNavigateToWallet={onBack} />;
  }

  const handlePaymentMethodPress = (method: PaymentMethod) => {
    if (method.type === 'saved' && method.icon === 'visa') {
      // Navigate to CardDetailsScreen for saved Visa cards
      setShowCardDetails(true);
    } else {
      // Navigate to CreditCardTopUpScreen for other payment methods
      setShowCreditCard(true);
    }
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
          Top Up Your Wallet
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* My Saved Top Up Methods */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 16
          }}>
            My saved Top Up Methods
          </Text>

          {savedMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => handlePaymentMethodPress(method)}
              style={{
                backgroundColor: 'white',
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 2
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                {/* VISA Logo */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: '#f3f4f6',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 16
                }}>
                  <Text style={{ 
                    fontSize: 20, 
                    fontWeight: 'bold',
                    color: '#1e3a8a'
                  }}>
                    VISA
                  </Text>
                </View>
                
                <View style={{ flex: 1 }}>
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: '600', 
                    color: '#111827',
                    marginBottom: 4
                  }}>
                    {method.title}
                  </Text>
                  <Text style={{ 
                    fontSize: 14, 
                    color: '#6b7280'
                  }}>
                    {method.subtitle}
                  </Text>
                </View>
              </View>

              <ChevronRight size={24} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Other Top Up Methods */}
        <View style={{ paddingHorizontal: 24, marginTop: 24, paddingBottom: 100 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 16
          }}>
            Other Top Up Methods
          </Text>

          {otherMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => handlePaymentMethodPress(method)}
              style={{
                backgroundColor: 'white',
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 2
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                {/* Credit Card Icon */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: '#dbeafe',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 16
                }}>
                  <CreditCard size={28} color="#3b82f6" />
                </View>
                
                <View style={{ flex: 1 }}>
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: '600', 
                    color: '#111827',
                    marginBottom: 4
                  }}>
                    {method.title}
                  </Text>
                  <Text style={{ 
                    fontSize: 14, 
                    color: '#6b7280'
                  }}>
                    {method.subtitle}
                  </Text>
                </View>

                {/* Card Logos */}
                {method.showCardLogos && (
                  <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center',
                    marginRight: 12
                  }}>
                    {/* Mastercard */}
                    <View style={{
                      width: 36,
                      height: 24,
                      marginRight: 8,
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <View style={{ flexDirection: 'row' }}>
                        <View style={{
                          width: 16,
                          height: 16,
                          borderRadius: 8,
                          backgroundColor: '#eb001b'
                        }} />
                        <View style={{
                          width: 16,
                          height: 16,
                          borderRadius: 8,
                          backgroundColor: '#f79e1b',
                          marginLeft: -8
                        }} />
                      </View>
                    </View>
                    
                    {/* VISA */}
                    <View style={{
                      width: 36,
                      height: 24,
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <Text style={{ 
                        fontSize: 10, 
                        fontWeight: 'bold',
                        color: '#1e3a8a'
                      }}>
                        VISA
                      </Text>
                    </View>
                  </View>
                )}
              </View>

              <ChevronRight size={24} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}