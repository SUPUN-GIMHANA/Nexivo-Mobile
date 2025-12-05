import React from 'react';
import { 
  View, 
  Text, 
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet
} from 'react-native';
import { ArrowLeft, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface Transaction {
  id: string;
  method: string;
  account: string;
  amount: string;
  status: 'completed' | 'pending' | 'rejected';
  date: string;
  time?: string;
  isToday?: boolean;
  isYesterday?: boolean;
}

export default function WithdrawalHistoryScreen() {
  const router = useRouter();
  
  const handleBack = () => {
    router.back();
  };

  const transactions: Transaction[] = [
    {
      id: 'WD-10481',
      method: 'VISA 5421',
      account: 'VISA 5421',
      amount: '500.00',
      status: 'pending',
      date: 'Today',
      time: '14:30'
    },
    {
      id: 'WD-10452',
      method: 'Commercial Bank',
      account: 'Commercial Bank',
      amount: '1500.00',
      status: 'completed',
      date: 'Today',
      time: '13:45'
    },
    {
      id: 'WD-10452',
      method: 'Bank of Ceylon - BOC',
      account: 'Bank of Ceylon - BOC',
      amount: '1500.00',
      status: 'completed',
      date: 'Today',
      time: '13:45'
    },
    {
      id: 'WD-10461',
      method: 'VISA 5421',
      account: 'VISA 5421',
      amount: '500.00',
      status: 'pending',
      date: 'Yesterday',
      isYesterday: true
    },
    {
      id: 'WD-10452',
      method: 'Commercial Bank',
      account: 'Commercial Bank',
      amount: '1500.00',
      status: 'completed',
      date: 'Yesterday',
      isYesterday: true
    },
    {
      id: 'WD-10462',
      method: 'Bank of Ceylon - ROC',
      account: 'Bank of Ceylon - ROC',
      amount: '1500.00',
      status: 'completed',
      date: 'Yesterday',
      isYesterday: true
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} color="#10b981" />;
      case 'pending':
        return <Clock size={16} color="#f59e0b" />;
      case 'rejected':
        return <XCircle size={16} color="#ef4444" />;
      default:
        return <CheckCircle size={16} color="#10b981" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'pending':
        return '#f59e0b';
      case 'rejected':
        return '#ef4444';
      default:
        return '#10b981';
    }
  };

  const totalWithdrawn = '415,708.20';
  const pendingAmount = '8,000';
  const rejectedAmount = '1,000';

  const groupedTransactions = transactions.reduce((groups, transaction) => {
    const date = transaction.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
    return groups;
  }, {} as Record<string, Transaction[]>);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={handleBack}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Withdrawal History</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Withdrawn</Text>
            <Text style={styles.totalAmount}>{totalWithdrawn} LKR</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.statusIndicator, { backgroundColor: '#fef3c7' }]}>
                <Clock size={16} color="#f59e0b" />
              </View>
              <View>
                <Text style={styles.statLabel}>Pending</Text>
                <Text style={styles.statAmount}>{pendingAmount} LKR</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <View style={[styles.statusIndicator, { backgroundColor: '#fee2e2' }]}>
                <XCircle size={16} color="#ef4444" />
              </View>
              <View>
                <Text style={styles.statLabel}>Rejected</Text>
                <Text style={styles.statAmount}>{rejectedAmount} LKR</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Transaction History */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Withdrawal History</Text>
          
          {Object.entries(groupedTransactions).map(([date, dateTransactions]) => (
            <View key={date} style={styles.dateGroup}>
              {/* Date Header */}
              <View style={styles.dateHeader}>
                <Calendar size={16} color="#6b7280" />
                <Text style={styles.dateText}>{date}</Text>
              </View>

              {/* Transactions for this date */}
              {dateTransactions.map((transaction, index) => (
                <TouchableOpacity
                  key={`${transaction.id}-${index}`}
                  style={styles.transactionCard}
                  onPress={() => router.push(`/wallet/WithdrawalDetails?transactionId=${transaction.id}` as any)}
                >
                  <View style={styles.transactionMain}>
                    <View style={styles.transactionInfo}>
                      <Text style={styles.methodText}>{transaction.method}</Text>
                      <Text style={styles.idText}>Transaction ID: {transaction.id}</Text>
                    </View>
                    
                    <View style={styles.amountSection}>
                      <Text style={styles.amountText}>LKR {transaction.amount}</Text>
                      <View style={styles.statusRow}>
                        {getStatusIcon(transaction.status)}
                        <Text style={[styles.statusText, { color: getStatusColor(transaction.status) }]}> 
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  summaryContainer: {
    padding: 24,
  },
  summaryCard: {
    marginBottom: 20,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  statAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginHorizontal: 24,
  },
  historySection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 20,
  },
  dateGroup: {
    marginBottom: 24,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginLeft: 8,
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  transactionMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  transactionInfo: {
    flex: 1,
  },
  methodText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  idText: {
    fontSize: 14,
    color: '#6b7280',
  },
  amountSection: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
});