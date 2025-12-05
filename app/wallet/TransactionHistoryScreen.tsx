import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Dimensions
} from 'react-native';
import { ArrowLeft, Search } from 'lucide-react-native';

const { width: screenWidth } = Dimensions.get('window');

interface Transaction {
  id: number;
  name: string;
  type: 'Top up' | 'Withdraw' | 'Invest' | 'Income';
  amount: string;
  date: string;
  isPositive: boolean;
}

export default function TransactionHistoryScreen({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const transactions: Transaction[] = [
    {
      id: 1,
      name: 'Dulanjana Lakshan',
      type: 'Top up',
      amount: '+$15000.00',
      date: 'Today',
      isPositive: true
    },
    {
      id: 2,
      name: 'Dulanjana Lakshan',
      type: 'Withdraw',
      amount: '-$200.00',
      date: 'Today',
      isPositive: false
    },
    {
      id: 3,
      name: 'Aggro Lanka (Pvt) Ltd',
      type: 'Invest',
      amount: '-$350.00',
      date: 'Today',
      isPositive: false
    },
    {
      id: 4,
      name: 'Green Field',
      type: 'Income',
      amount: '+$15000.00',
      date: 'Yesterday',
      isPositive: true
    },
    {
      id: 5,
      name: 'Dulanjana Lakshan',
      type: 'Withdraw',
      amount: '-$200.00',
      date: 'Yesterday',
      isPositive: false
    },
    {
      id: 6,
      name: 'Aggro Lanka (Pvt) Ltd',
      type: 'Invest',
      amount: '-$350.00',
      date: 'Yesterday',
      isPositive: false
    },
    {
      id: 7,
      name: 'Green Field',
      type: 'Income',
      amount: '+$12000.00',
      date: '06 November',
      isPositive: true
    },
    {
      id: 8,
      name: 'Dulanjana Lakshan',
      type: 'Top up',
      amount: '+$5000.00',
      date: '06 November',
      isPositive: true
    },
    {
      id: 9,
      name: 'Aggro Lanka (Pvt) Ltd',
      type: 'Invest',
      amount: '-$250.00',
      date: '06 November',
      isPositive: false
    },
    {
      id: 10,
      name: 'Project Alpha',
      type: 'Income',
      amount: '+$8000.00',
      date: '05 November',
      isPositive: true
    },
    {
      id: 11,
      name: 'Dulanjana Lakshan',
      type: 'Withdraw',
      amount: '-$150.00',
      date: '05 November',
      isPositive: false
    },
    {
      id: 12,
      name: 'Tech Solutions',
      type: 'Invest',
      amount: '-$600.00',
      date: '04 November',
      isPositive: false
    }
  ];

  // Group transactions by date
  const groupedTransactions = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.date]) {
      acc[transaction.date] = [];
    }
    acc[transaction.date].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);

  // Filter transactions based on search query
  const filteredTransactions = Object.entries(groupedTransactions).reduce((acc, [date, items]) => {
    const filteredItems = items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filteredItems.length > 0) {
      acc[date] = filteredItems;
    }
    return acc;
  }, {} as Record<string, Transaction[]>);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Top up':
        return '#10b981';
      case 'Withdraw':
        return '#ef4444';
      case 'Invest':
        return '#f59e0b';
      case 'Income':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  };

  const getTransactionIcon = (type: string, isPositive: boolean) => {
    switch (type) {
      case 'Top up':
        return '💰';
      case 'Withdraw':
        return '💳';
      case 'Invest':
        return '📊';
      case 'Income':
        return isPositive ? '💸' : '📉';
      default:
        return '👤';
    }
  };

  const getTransactionBackgroundColor = (type: string, isPositive: boolean) => {
    switch (type) {
      case 'Top up':
        return '#d1fae5';
      case 'Withdraw':
        return '#fee2e2';
      case 'Invest':
        return '#fef3c7';
      case 'Income':
        return isPositive ? '#dbeafe' : '#fee2e2';
      default:
        return '#f3f4f6';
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
          Transaction History
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 16 }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
            borderWidth: 1,
            borderColor: '#e5e7eb'
          }}>
            <Search size={20} color="#9ca3af" />
            <TextInput
              style={{
                flex: 1,
                marginLeft: 12,
                fontSize: 16,
                color: '#111827',
                padding: 0
              }}
              placeholder="Search Transaction"
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {/* Search Button */}
            <TouchableOpacity 
              style={{
                backgroundColor: '#3b82f6',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 12,
                marginLeft: 8
              }}
              onPress={() => {
                // Handle search functionality
                console.log('Searching for:', searchQuery);
              }}
            >
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>Search</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Transaction List */}
        <View style={{ paddingHorizontal: 24, paddingBottom: 100 }}>
          {Object.entries(filteredTransactions).map(([date, items]) => (
            <View key={date} style={{ marginBottom: 32 }}>
              {/* Date Header */}
              <Text style={{ 
                fontSize: 18, 
                fontWeight: '600', 
                color: '#374151',
                marginBottom: 16,
                paddingLeft: 8
              }}>
                {date}
              </Text>

              {/* Transaction Items */}
              {items.map((transaction) => (
                <View
                  key={transaction.id}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                    elevation: 2,
                    borderWidth: 1,
                    borderColor: '#f3f4f6'
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    {/* Transaction Icon */}
                    <View style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: getTransactionBackgroundColor(transaction.type, transaction.isPositive),
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: 12
                    }}>
                      <Text style={{ fontSize: 20 }}>
                        {getTransactionIcon(transaction.type, transaction.isPositive)}
                      </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={{ 
                        fontSize: 16, 
                        fontWeight: '600', 
                        color: '#111827',
                        marginBottom: 4
                      }}>
                        {transaction.name}
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{
                          backgroundColor: getTypeColor(transaction.type) + '20',
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          borderRadius: 8,
                          marginRight: 8
                        }}>
                          <Text style={{ 
                            fontSize: 12, 
                            fontWeight: '500', 
                            color: getTypeColor(transaction.type)
                          }}>
                            {transaction.type}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Amount */}
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: 'bold', 
                    color: transaction.isPositive ? '#10b981' : '#ef4444'
                  }}>
                    {transaction.amount}
                  </Text>
                </View>
              ))}
            </View>
          ))}

          {/* No Results Message */}
          {Object.keys(filteredTransactions).length === 0 && (
            <View style={{ 
              alignItems: 'center', 
              justifyContent: 'center', 
              paddingVertical: 60 
            }}>
              <Text style={{ 
                fontSize: 16, 
                color: '#6b7280',
                textAlign: 'center'
              }}>
                {searchQuery ? 'No transactions found for your search.' : 'No transactions available.'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}