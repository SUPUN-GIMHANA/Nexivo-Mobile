import React from 'react';
import { 
  View, 
  Text, 
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { ArrowLeft, ChevronRight, CreditCard, Building2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface WithdrawalMethod {
  id: number;
  type: 'saved' | 'other';
  title: string;
  subtitle?: string;
  cardNumber?: string;
  icon: 'visa' | 'bank' | 'card' | 'transfer';
  showCardLogos?: boolean;
  bankName?: string;
}

export default function WithdrawScreen() {
  const router = useRouter();
  
  const handleBack = () => {
    router.back();
  };

  const handleViewAll = () => {
    // Navigate to the withdrawal history route that exists in the app folder
    router.push('/wallet/WithdrawalHistoryScreenProps' as any);
  };

  const withdrawalMethods: WithdrawalMethod[] = [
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
      type: 'saved',
      title: '1482 02** **** 8583',
      subtitle: 'Peoples Bank',
      icon: 'bank',
      bankName: 'Peoples Bank'
    },
    {
      id: 3,
      type: 'other',
      title: 'Credit/Debit Card',
      subtitle: 'Credit/Debit Card',
      icon: 'card',
      showCardLogos: true
    },
    {
      id: 4,
      type: 'other',
      title: 'Bank Transfer',
      subtitle: 'Bank Transfer',
      icon: 'transfer',
      showCardLogos: false
    }
  ];

  const savedMethods = withdrawalMethods.filter(m => m.type === 'saved');
  const otherMethods = withdrawalMethods.filter(m => m.type === 'other');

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
          fontSize: 20, 
          fontWeight: 'bold', 
          color: '#111827',
          flex: 1
        }}>
          Withdraw Funds
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Available Balance */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
          <Text style={{ 
            fontSize: 32, 
            fontWeight: 'bold', 
            color: '#111827',
            marginBottom: 4
          }}>
            415,708.20 LKR
          </Text>
          <Text style={{ 
            fontSize: 16, 
            color: '#6b7280',
            marginBottom: 24
          }}>
            Available Balance
          </Text>

          {/* Last Withdrawal Info */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24
          }}>
            <View>
              <Text style={{ 
                fontSize: 14, 
                color: '#111827',
                marginBottom: 4
              }}>
                Last Withdrawal : <Text style={{ fontWeight: '600' }}>Rs. 5,000.00</Text>
              </Text>
              <Text style={{ 
                fontSize: 12, 
                color: '#6b7280'
              }}>
                (on 02 Oct 2025)
              </Text>
            </View>
            <TouchableOpacity onPress={handleViewAll}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#3b82f6' }}>
                View All
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* My Saved Withdrawal Methods */}
        <View style={{ paddingHorizontal: 24, marginTop: 8 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 16
          }}>
            My saved Withdrawal Methods
          </Text>

          {savedMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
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
                {/* Icon/Logo */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: method.icon === 'visa' ? '#f3f4f6' : '#fef3c7',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 16
                }}>
                  {method.icon === 'visa' ? (
                    <Text style={{ 
                      fontSize: 20, 
                      fontWeight: 'bold',
                      color: '#1e3a8a'
                    }}>
                      VISA
                    </Text>
                  ) : (
                    <Text style={{ 
                      fontSize: 24
                    }}>
                      🏦
                    </Text>
                  )}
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

        {/* Other Withdrawal Methods */}
        <View style={{ paddingHorizontal: 24, marginTop: 24, paddingBottom: 100 }}>
          <Text style={{ 
            fontSize: 16, 
            fontWeight: '600', 
            color: '#111827',
            marginBottom: 16
          }}>
            Other Withdrawal Methods
          </Text>

          {otherMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              onPress={() => {
                // Navigate to CardWithdrawal for card methods, BankWithdrawal for transfer
                if (method.icon === 'card') {
                  router.push('/wallet/CardWithdrawalScreen' as any);
                } else if (method.icon === 'transfer') {
                  router.push('/wallet/BankWithdrawal' as any);
                }
              }}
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
                {/* Icon */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: method.icon === 'card' ? '#dbeafe' : '#dbeafe',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 16
                }}>
                  {method.icon === 'card' ? (
                    <CreditCard size={28} color="#3b82f6" />
                  ) : (
                    <Building2 size={28} color="#3b82f6" />
                  )}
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

                {/* Bank logos for Bank Transfer */}
                {method.icon === 'transfer' && (
                  <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center',
                    marginRight: 12
                  }}>
                    {/* Bank 1 */}
                    <View style={{
                      width: 36,
                      height: 24,
                      marginRight: 8,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: '#dbeafe',
                      borderRadius: 4
                    }}>
                      <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#3b82f6' }}>CB</Text>
                    </View>
                    
                    {/* Bank 2 */}
                    <View style={{
                      width: 36,
                      height: 24,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: '#fef3c7',
                      borderRadius: 4
                    }}>
                      <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#f59e0b' }}>BOC</Text>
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