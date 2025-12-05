import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { Bell, ArrowUp, ArrowDown, TrendingUp, TrendingDown } from 'lucide-react-native';
import TopUpScreen from './TopUpScreen';
import WithdrawScreen from './WithdrawScreen';
import IncomeOverviewScreen from './IncomeOverviewScreen';
import LostProfitScreen from './LostProfitScreen';
import TransactionHistoryScreen from './TransactionHistoryScreen';

interface Transaction {
  id: number;
  name: string;
  type: 'Top up' | 'Withdraw' | 'Invest' | 'Income';
  amount: number;
  icon: string;
  isPositive: boolean;
}

export default function WalletScreen() {
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showIncomeOverview, setShowIncomeOverview] = useState(false);
  const [showLostProfit, setShowLostProfit] = useState(false);
  const [showTransactionHistory, setShowTransactionHistory] = useState(false);

  const transactions: Transaction[] = [
    {
      id: 1,
      name: 'Dulanjana Lakshan',
      type: 'Top up',
      amount: 15000.00,
      icon: '👤',
      isPositive: true
    },
    {
      id: 2,
      name: 'Dulanjana Lakshan',
      type: 'Withdraw',
      amount: -200.00,
      icon: '👤',
      isPositive: false
    },
    {
      id: 3,
      name: 'Aggro Lanka (Pvt) Ltd',
      type: 'Invest',
      amount: -350.00,
      icon: '👤',
      isPositive: false
    },
    {
      id: 4,
      name: 'Green Field',
      type: 'Income',
      amount: 15000.00,
      icon: '👤',
      isPositive: true
    }
  ];

  const todayTransactions = transactions.slice(0, 3);
  const yesterdayTransactions = transactions.slice(3);

  // Show screens if active - ADD TransactionHistoryScreen HERE
  if (showTopUp) {
    return <TopUpScreen onBack={() => setShowTopUp(false)} />;
  }
  if (showWithdraw) {
    return <WithdrawScreen onBack={() => setShowWithdraw(false)} />;
  }
  if (showIncomeOverview) {
    return <IncomeOverviewScreen onBack={() => setShowIncomeOverview(false)} />;
  }
  if (showLostProfit) {
    return <LostProfitScreen onBack={() => setShowLostProfit(false)} />;
  }
  if (showTransactionHistory) {
    return <TransactionHistoryScreen onBack={() => setShowTransactionHistory(false)} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 48, height: 48, marginRight: 12, backgroundColor: '#d1d5db', borderRadius: 24 }}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }}
                  style={{ width: 48, height: 48, borderRadius: 24 }}
                />
              </View>
              <View>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>Supun Gimhana</Text>
                <Text style={{ fontSize: 14, color: '#6b7280' }}>Founder & chairman at Pixel Wave</Text>
              </View>
            </View>
            <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
              <Bell size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Card */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <View style={{
            backgroundColor: '#1e3a8a',
            borderRadius: 24,
            padding: 24,
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative circles */}
            <View style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: 'rgba(59, 130, 246, 0.3)'
            }} />
            <View style={{
              position: 'absolute',
              bottom: -30,
              right: 20,
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: 'rgba(59, 130, 246, 0.2)'
            }} />

            <Text style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.8)', marginBottom: 8 }}>
              Current balance
            </Text>
            <Text style={{ fontSize: 36, fontWeight: 'bold', color: 'white', marginBottom: 24 }}>
              LKR 38,000.00
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 4 }}>
                  Account Number
                </Text>
                <Text style={{ fontSize: 14, color: 'white', fontWeight: '600' }}>
                  *******40SG45Z123145
                </Text>
              </View>
              <View style={{
                backgroundColor: 'rgba(251, 191, 36, 0.9)',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                flexDirection: 'row',
                alignItems: 'center'
              }}>
                <Text style={{ fontSize: 16, marginRight: 4 }}>🇱🇰</Text>
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>LKR</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ 
          flexDirection: 'row', 
          paddingHorizontal: 24, 
          marginTop: 24,
          justifyContent: 'space-between'
        }}>
          <TouchableOpacity 
            onPress={() => setShowTopUp(true)}
            style={{
              flex: 1,
              backgroundColor: 'white',
              borderRadius: 16,
              padding: 16,
              alignItems: 'center',
              marginRight: 8,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2
            }}
          >
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#3b82f6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 8
            }}>
              <ArrowUp size={24} color="white" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Top Up</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowIncomeOverview(true)} 
            style={{
            flex: 1,
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 16,
            alignItems: 'center',
            marginHorizontal: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2
          }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#3b82f6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 8
            }}>
              <ArrowDown size={24} color="white" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Income</Text>
          </TouchableOpacity>

          <TouchableOpacity
          onPress={() => setShowWithdraw(true)}
           style={{
            flex: 1,
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 16,
            alignItems: 'center',
            marginHorizontal: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2
          }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#3b82f6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 8
            }}>
              <TrendingDown size={24} color="white" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Withdraw</Text>
          </TouchableOpacity>

          <TouchableOpacity
          onPress={() => setShowLostProfit(true)}
           style={{
            flex: 1,
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 16,
            alignItems: 'center',
            marginLeft: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2
          }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#3b82f6',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 8
            }}>
              <TrendingUp size={24} color="white" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Lost & Profit</Text>
          </TouchableOpacity>
        </View>

        {/* Transaction History */}
        <View style={{ paddingHorizontal: 24, marginTop: 32, paddingBottom: 100 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#111827' }}>Transaction History</Text>
            <TouchableOpacity onPress={() => setShowTransactionHistory(true)}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#3b82f6' }}>View All</Text>
            </TouchableOpacity>
          </View>

          {/* Today Section */}
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#6b7280', marginBottom: 12, textAlign: 'center' }}>
            Today
          </Text>

          {todayTransactions.map((transaction) => (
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
                elevation: 2
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: transaction.isPositive ? '#dbeafe' : '#fee2e2',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12
                }}>
                  {transaction.isPositive ? (
                    <ArrowUp size={24} color="#3b82f6" />
                  ) : (
                    <ArrowDown size={24} color="#ef4444" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#111827', marginBottom: 2 }}>
                    {transaction.name}
                  </Text>
                  <Text style={{ fontSize: 14, color: '#6b7280' }}>
                    {transaction.type}
                  </Text>
                </View>
              </View>
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: transaction.isPositive ? '#10b981' : '#ef4444'
              }}>
                {transaction.isPositive ? '+' : ''}{transaction.amount < 0 ? '-' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}

          {/* Yesterday Section */}
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#6b7280', marginTop: 24, marginBottom: 12, textAlign: 'center' }}>
            Yesterday
          </Text>

          {yesterdayTransactions.map((transaction) => (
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
                elevation: 2
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <View style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: transaction.isPositive ? '#dbeafe' : '#fee2e2',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12
                }}>
                  {transaction.isPositive ? (
                    <ArrowUp size={24} color="#3b82f6" />
                  ) : (
                    <ArrowDown size={24} color="#ef4444" />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#111827', marginBottom: 2 }}>
                    {transaction.name}
                  </Text>
                  <Text style={{ fontSize: 14, color: '#6b7280' }}>
                    {transaction.type}
                  </Text>
                </View>
              </View>
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: transaction.isPositive ? '#10b981' : '#ef4444'
              }}>
                {transaction.isPositive ? '+' : ''}{transaction.amount < 0 ? '-' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
      
      {/* Transaction History Screen - ADD THIS AT THE END */}
      {showTransactionHistory && (
        <TransactionHistoryScreen onBack={() => setShowTransactionHistory(false)} />
      )}
    </SafeAreaView>
  );
}