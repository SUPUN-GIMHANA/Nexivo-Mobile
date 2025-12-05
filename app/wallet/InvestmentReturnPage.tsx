import React from 'react';
import { SafeAreaView, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
// useSearchParams typing can sometimes mismatch; require at runtime and fall back safely
const _expoRouter: any = require('expo-router');
const useSearchParams: (() => Record<string, string | undefined>) | undefined = _expoRouter?.useSearchParams;
import { ArrowLeft } from 'lucide-react-native';

export default function InvestmentReturnPage() {
  const router = useRouter();

  const params = useSearchParams ? useSearchParams() : ({} as Record<string, string | undefined>);
  const projectName = params?.project ? decodeURIComponent(params.project) : 'Project A';

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <View style={{ backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 }}>
          <TouchableOpacity onPress={handleBack} style={{ marginRight: 12, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
            <ArrowLeft size={20} color="#111827" />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>{projectName}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        {/* Main Transaction Details */}
        <View style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <DetailRow label="Project Name:" value={projectName} />
          <DetailRow label="Type:" value="Investment Return" />
          <DetailRow label="Amount:" value="LKR 1500.00" valueStyle={{ fontWeight: '700' }} />
          <DetailRow label="Date Received:" value="09 Oct 2025" />
          <DetailRow label="Payment Method:" value="Wallet Transfer" />
          <DetailRow label="Status:" value="Completed" valueStyle={{ color: '#10b981', fontWeight: '700' }} />
        </View>

        {/* Project / Source Details */}
        <View style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Project / Source Details</Text>
          <DetailRow label="Project Owner:" value="ABC Holdings (Pvt) Ltd" />
          <DetailRow label="Project Category:" value="Business & Startup" />
          <DetailRow label="Investment ID:" value="INV-10245" />
          <DetailRow label="Investment Amount:" value="LKR 50,000.00" valueStyle={{ fontWeight: '700' }} />
          <DetailRow label="Profit Percentage:" value="24%" />
          <DetailRow label="Duration:" value="6 Months" />
        </View>

        {/* Transaction Information */}
        <View style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Transaction Information</Text>
          <DetailRow label="Transaction ID:" value="TXN-784512" />
          <DetailRow label="Transaction Date:" value="09 Oct 2025" />
          <DetailRow label="Payment Gateway:" value="Internal Wallet" />
          <DetailRow label="Wallet Balance After Transaction:" value="LKR 150,000.00" valueStyle={{ fontWeight: '700' }} />
          <DetailRow label="Profit Percentage:" value="24%" />
          <DetailRow label="Duration:" value="6 Months" />
        </View>

        <TouchableOpacity
          style={{ backgroundColor: '#1e3a8a', paddingVertical: 14, borderRadius: 12, alignItems: 'center' }}
          onPress={() => {
            // Navigate to the InvestmentProject screen and pass the project name as a query param
            router.push(`/wallet/InvestmentProject?project=${encodeURIComponent(projectName)}` as any);
          }}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>View Project Details</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

interface DetailRowProps {
  label: string;
  value: React.ReactNode;
  valueStyle?: object;
}

function DetailRow({ label, value, valueStyle = {} }: DetailRowProps) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
      <Text style={{ color: '#6b7280' }}>{label}</Text>
      <Text style={[{ textAlign: 'right' }, valueStyle as any]}>{value}</Text>
    </View>
  );
}