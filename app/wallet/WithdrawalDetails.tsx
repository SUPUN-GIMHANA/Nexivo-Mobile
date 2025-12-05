import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function WithdrawalDetails() {
  const router = useRouter();
  const handleBack = () => router.back();

  const withdrawalData = {
    title: 'Visa 5421',
    referenceId: 'WD-10452',
    method: 'Credit/Debit Card',
    bankName: 'Peoples Bank',
    cardNumber: '**** 2451',
    amount: 'LKR 500.00',
    fee: 'LKR 25.00',
    date: '09 Oct 2025',
    status: 'Completed'
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, backgroundColor: '#f3f4f6' }}>
        <TouchableOpacity onPress={handleBack} style={{ marginRight: 16 }}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', flex: 1, textAlign: 'center', marginRight: 40 }}>
          {withdrawalData.title}
        </Text>
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 8 }}>
        {/* Details List */}
        <View style={{ backgroundColor: 'transparent' }}>
          {/* Reference ID */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Reference ID :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.referenceId}</Text>
          </View>

          {/* Method */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Method :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.method}</Text>
          </View>

          {/* Bank Name */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Bank Name :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.bankName}</Text>
          </View>

          {/* Card Number */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Card Number :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.cardNumber}</Text>
          </View>

          {/* Amount */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Amount :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '600' }}>{withdrawalData.amount}</Text>
          </View>

          {/* Fee */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Fee :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.fee}</Text>
          </View>

          {/* Date */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Date :</Text>
            <Text style={{ fontSize: 15, color: '#4b5563', fontWeight: '400' }}>{withdrawalData.date}</Text>
          </View>

          {/* Status */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 }}>
            <Text style={{ fontSize: 15, color: '#000', fontWeight: '400' }}>Status :</Text>
            <Text style={{ fontSize: 15, color: '#10b981', fontWeight: '600', fontStyle: 'italic' }}>{withdrawalData.status}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: 16, backgroundColor: '#f3f4f6' }}>
        {/* Download Receipt Button */}
        <TouchableOpacity 
          style={{ width: '100%', paddingVertical: 16, backgroundColor: '#1e3a8a', borderRadius: 8, alignItems: 'center', marginBottom: 12 }}
        >
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#fff' }}>Download Receipt</Text>
        </TouchableOpacity>

        {/* Report an Issue Button */}
        <TouchableOpacity 
          style={{ width: '100%', paddingVertical: 4, alignItems: 'center' }}
        >
          <Text style={{ fontSize: 15, fontWeight: '400', color: '#ef4444' }}>Report an Issue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}