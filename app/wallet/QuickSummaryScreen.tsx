import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

interface QuickSummaryScreenProps {
  onBack: () => void;
  onConfirm: () => void;
  amount: string;
  paymentMethod?: string;
}

export default function QuickSummaryScreen({ 
  onBack, 
  onConfirm, 
  amount, 
  paymentMethod = 'Debit Card' 
}: QuickSummaryScreenProps) {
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

      {/* Summary Content */}
      <View style={{ flex: 1, padding: 24 }}>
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
            <Text style={{ fontSize: 16, color: '#111827' }}>Amount :</Text>
            <Text style={{ 
              fontSize: 16,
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
            <Text style={{ fontSize: 16, color: '#111827' }}>Payment Method :</Text>
            <Text style={{ 
              fontSize: 16, 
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
            <Text style={{ fontSize: 16, color: '#111827' }}>Service Fee :</Text>
            <Text style={{ 
              fontSize: 16, 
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
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>Total :</Text>
            <Text style={{ 
              fontSize: 16, 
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
            Confirm Top Up
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}