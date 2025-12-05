// WalletScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import Profile from '../../components/profile';
import {
  Bell,
  ArrowUp,
  ArrowDown,
  HandCoins,
  Wallet,
  Coins,
  BarChart3
} from 'lucide-react-native';

import TopUpScreen from './TopUpScreen';
import WithdrawScreen from './WithdrawScreen';
import IncomeOverviewScreen from './IncomeOverviewScreen';
import IncomeSourcesScreen from './IncomeSourcesScreen';
import LostProfitScreen from './LostProfitScreen';
import LostProfitsPage from './LostProfitsPage';
import TransactionHistoryScreen from './TransactionHistoryScreen';

interface Transaction {
  id: number;
  name: string;
  type: 'Top up' | 'Withdraw' | 'Invest' | 'Income';
  amount: number;
  icon?: string;
  isPositive: boolean;
}

export default function WalletScreen() {
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showIncomeOverview, setShowIncomeOverview] = useState(false);
  const [showIncomeSources, setShowIncomeSources] = useState(false);
  const [showLostProfit, setShowLostProfit] = useState(false);
  const [showLostProfitsPage, setShowLostProfitsPage] = useState(false);
  const [showTransactionHistory, setShowTransactionHistory] = useState(false);

  const transactions: Transaction[] = [
    {
      id: 1,
      name: 'Dulanjana Lakshan',
      type: 'Top up',
      amount: 15000.0,
      isPositive: true
    },
    {
      id: 2,
      name: 'Dulanjana Lakshan',
      type: 'Withdraw',
      amount: -200.0,
      isPositive: false
    },
    {
      id: 3,
      name: 'Aggro Lanka (Pvt) Ltd',
      type: 'Invest',
      amount: -350.0,
      isPositive: false
    },
    {
      id: 4,
      name: 'Green Field',
      type: 'Income',
      amount: 15000.0,
      isPositive: true
    }
  ];

  const todayTransactions = transactions.slice(0, 3);
  const yesterdayTransactions = transactions.slice(3);

  // If a detail screen is active, render it
  if (showTopUp) {
    const TopUpComp: any = TopUpScreen;
    return <TopUpComp onBack={() => setShowTopUp(false)} />;
  }
  if (showWithdraw) {
    const WithdrawComp: any = WithdrawScreen;
    return (
      <WithdrawComp
        onBack={() => setShowWithdraw(false)}
        onViewHistory={() => {
          setShowWithdraw(false);
          setShowTransactionHistory(true);
        }}
      />
    );
  }
  if (showIncomeOverview) {
    const IncomeOverviewComp: any = IncomeOverviewScreen;
    return (
      <IncomeOverviewComp
        onBack={() => setShowIncomeOverview(false)}
        onNavigateToSources={() => {
          setShowIncomeOverview(false);
          setShowIncomeSources(true);
        }}
      />
    );
  }
  if (showIncomeSources) {
    const IncomeSourcesComp: any = IncomeSourcesScreen;
    return <IncomeSourcesComp onBack={() => setShowIncomeSources(false)} />;
  }
  if (showLostProfit) {
    const LostProfitComp: any = LostProfitScreen;
    return (
      <LostProfitComp
        onBack={() => setShowLostProfit(false)}
        onViewAll={() => {
          // close the summary and open the full Lost Profits page
          setShowLostProfit(false);
          setShowLostProfitsPage(true);
        }}
      />
    );
  }
  if (showLostProfitsPage) {
    const LostProfitsComp: any = LostProfitsPage;
    return <LostProfitsComp onBack={() => setShowLostProfitsPage(false)} />;
  }
  if (showTransactionHistory) {
    const TransactionHistoryComp: any = TransactionHistoryScreen;
    return <TransactionHistoryComp onBack={() => setShowTransactionHistory(false)} />;
  }

  const iconSize = 26;
  const iconStroke = 2;
  const iconColor = '#2563eb';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header (extracted to reusable Profile component) */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, backgroundColor: 'white' }}>
          <View style={{ marginBottom: 0 }}>
            <Profile onBellPress={() => {}} />
          </View>
        </View>

        {/* Balance Card */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <View style={{
            backgroundColor: '#1e40af',
            borderRadius: 24,
            padding: 24,
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative circles - subtle blue gradient overlays */}
            <View style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: 'rgba(96, 165, 250, 0.2)'
            }} />
            <View style={{
              position: 'absolute',
              bottom: -30,
              right: 20,
              width: 150,
              height: 150,
              borderRadius: 75,
              backgroundColor: 'rgba(147, 197, 253, 0.15)'
            }} />

            <Text style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.85)', marginBottom: 8 }}>
              Current balance
            </Text>
            <Text style={{ fontSize: 36, fontWeight: 'bold', color: 'white', marginBottom: 24 }}>
              LKR 38,000.00
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', marginBottom: 4 }}>
                  Account Number
                </Text>
                <Text style={{ fontSize: 14, color: 'white', fontWeight: '600' }}>
                  *******40SG45Z123145
                </Text>
              </View>
              {/* Updated Currency Badge - Transparent Frosted Glass Style */}
              <View style={{
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                paddingHorizontal: 16,
                paddingVertical: 9,
                borderRadius: 20,
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.3)',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2
              }}>
                <Text style={{ fontSize: 16, marginRight: 6 }}>🇱🇰</Text>
                <Text style={{ color: 'white', fontWeight: '700', fontSize: 16, letterSpacing: 0.3 }}>LKR</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{
          flexDirection: 'row',
          paddingHorizontal: 24,
          marginTop: 24,
          gap: 10
        }}>
          {/* Top Up */}
          <TouchableOpacity
            onPress={() => setShowTopUp(true)}
            style={{
              flex: 1,
              backgroundColor: 'white',
              borderRadius: 16,
              paddingTop: 12,
              paddingBottom: 10,
              paddingHorizontal: 4,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
              height: 85
            }}
          >
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Image 
                source={require('../../assets/icons/Top Up.png')} 
                resizeMode="contain"
              />
            </View>
            <Text style={{ fontSize: 11, fontWeight: '600', color: '#112486', textAlign: 'center', marginTop: 4 }} numberOfLines={1}>
              Top Up
            </Text>
          </TouchableOpacity>

          {/* Income */}
          <TouchableOpacity
            onPress={() => setShowIncomeOverview(true)}
            style={{
              flex: 1,
              backgroundColor: 'white',
              borderRadius: 16,
              paddingTop: 12,
              paddingBottom: 10,
              paddingHorizontal: 4,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
              height: 85
            }}
          >
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Image 
                source={require('../../assets/icons/Income.png')} 
                resizeMode="contain"
              />
            </View>
            <Text style={{ fontSize: 11, fontWeight: '600', color: '#112486', textAlign: 'center', marginTop: 4 }} numberOfLines={1}>
              Income
            </Text>
          </TouchableOpacity>

          {/* Withdraw */}
          <TouchableOpacity
            onPress={() => setShowWithdraw(true)}
            style={{
              flex: 1,
              backgroundColor: 'white',
              borderRadius: 16,
              paddingTop: 12,
              paddingBottom: 10,
              paddingHorizontal: 4,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
              height: 85
            }}
          >
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Image 
                source={require('../../assets/icons/Withdraw.png')} 
                resizeMode="contain"
              />
            </View>
            <Text style={{ fontSize: 11, fontWeight: '600', color: '#112486', textAlign: 'center', marginTop: 4 }} numberOfLines={1}>
              Withdraw
            </Text>
          </TouchableOpacity>

          {/* Lost & Profit */}
          <TouchableOpacity
            onPress={() => setShowLostProfit(true)}
            style={{
              flex: 1,
              backgroundColor: 'white',
              borderRadius: 16,
              paddingTop: 12,
              paddingBottom: 10,
              paddingHorizontal: 4,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
              height: 85
            }}
          >
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Image 
                source={require('../../assets/icons/Lost & Profit.png')} 
                resizeMode="contain"
              />
            </View>
            <Text style={{ fontSize: 11, fontWeight: '600', color: '#112486', textAlign: 'center', marginTop: 4 }} numberOfLines={1}>
              Lost & Profit
            </Text>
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
                  backgroundColor: transaction.isPositive ? '#dbeafe' : '#f3f4f6',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                  borderWidth: 2,
                  borderColor: transaction.isPositive ? '#2563eb' : '#9ca3af'
                }}>
                  {transaction.isPositive ? (
                    <ArrowUp size={22} color="#2563eb" strokeWidth={iconStroke} />
                  ) : (
                    <ArrowDown size={22} color="#6b7280" strokeWidth={iconStroke} />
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
                {transaction.isPositive ? '+' : ''}{transaction.amount < 0 ? '-' : ''}LKR {Math.abs(transaction.amount).toFixed(2)}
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
                  backgroundColor: transaction.isPositive ? '#dbeafe' : '#f3f4f6',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                  borderWidth: 2,
                  borderColor: transaction.isPositive ? '#2563eb' : '#9ca3af'
                }}>
                  {transaction.isPositive ? (
                    <ArrowUp size={22} color="#2563eb" strokeWidth={iconStroke} />
                  ) : (
                    <ArrowDown size={22} color="#6b7280" strokeWidth={iconStroke} />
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
                {transaction.isPositive ? '+' : ''}{transaction.amount < 0 ? '-' : ''}LKR {Math.abs(transaction.amount).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {showTransactionHistory && (
        <TransactionHistoryScreen onBack={() => setShowTransactionHistory(false)} />
      )}
    </SafeAreaView>
  );
}