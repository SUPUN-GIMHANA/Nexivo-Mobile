import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  SafeAreaView,
  TextInput
} from 'react-native';
import { ArrowLeft, Search } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface IncomeItem {
  id: number;
  project: string;
  amount: string;
  type: string;
  date: string;
  icon: string;
}

export default function IncomeSourcesScreen({ onBack }: { onBack: () => void }) {
  const router = useRouter();
  const [searchText, setSearchText] = React.useState('');

  const incomeData: IncomeItem[] = [
    {
      id: 1,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 2,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 3,
      project: 'Referral Bonus',
      amount: 'LKR 50.00',
      type: 'Commission',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 4,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: 'Yesterday',
      icon: '💎'
    },
    {
      id: 5,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: 'Yesterday',
      icon: '💎'
    },
    {
      id: 6,
      project: 'Referral Bonus',
      amount: 'LKR 50.00',
      type: 'Commission',
      date: 'Yesterday',
      icon: '💎'
    },
    {
      id: 7,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: '06 November',
      icon: '💎'
    },
    {
      id: 8,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: '06 November',
      icon: '💎'
    },
    {
      id: 9,
      project: 'Referral Bonus',
      amount: 'LKR 50.00',
      type: 'Commission',
      date: '06 November',
      icon: '💎'
    }
  ];

  // Filter income data based on search
  const filteredData = incomeData.filter(item => 
    item.project.toLowerCase().includes(searchText.toLowerCase()) ||
    item.type.toLowerCase().includes(searchText.toLowerCase())
  );

  // Group filtered income items by date
  const groupedIncome = filteredData.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = [];
    }
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, IncomeItem[]>);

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
          Income Sources
        </Text>
      </View>

      {/* Search Bar */}
      <View style={{ 
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 24
      }}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {/* Search Input */}
          <View style={{ 
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#f3f4f6',
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 12
          }}>
            <Search size={20} color="#9ca3af" />
            <TextInput
              style={{ 
                flex: 1,
                marginLeft: 8,
                fontSize: 14,
                color: '#111827'
              }}
              placeholder="Search Source"
              placeholderTextColor="#9ca3af"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          {/* Search Button */}
          <TouchableOpacity style={{
            backgroundColor: '#1e40af',
            borderRadius: 12,
            paddingHorizontal: 24,
            paddingVertical: 12,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Text style={{ 
              color: 'white',
              fontSize: 14,
              fontWeight: '600'
            }}>
              Search
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Income List */}
      <ScrollView 
        style={{ flex: 1 }} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {Object.entries(groupedIncome).map(([date, items]) => (
          <View key={date}>
            {/* Date Header */}
            <Text style={{ 
              fontSize: 14, 
              fontWeight: '500', 
              color: '#9ca3af',
              marginBottom: 16,
              marginTop: 24,
              textAlign: 'center'
            }}>
              {date}
            </Text>

            {/* Income Items */}
            <View style={{ paddingHorizontal: 24 }}>
              {items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => router.push(`/wallet/InvestmentReturnPage?project=${encodeURIComponent(item.project)}` as any)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                    elevation: 2
                  }}
                >
                  {/* Icon */}
                  <View style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: '#d1fae5',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12
                  }}>
                    <Text style={{ fontSize: 20 }}>{item.icon}</Text>
                  </View>

                  {/* Project Info */}
                  <View style={{ flex: 1 }}>
                    <Text style={{ 
                      fontSize: 16, 
                      fontWeight: '600', 
                      color: '#111827',
                      marginBottom: 4
                    }}>
                      {item.project}
                    </Text>
                    <Text style={{ 
                      fontSize: 13, 
                      color: '#9ca3af'
                    }}>
                      {item.type}
                    </Text>
                  </View>

                  {/* Amount */}
                  <Text style={{ 
                    fontSize: 15, 
                    fontWeight: '600', 
                    color: '#1e40af'
                  }}>
                    {item.amount}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}