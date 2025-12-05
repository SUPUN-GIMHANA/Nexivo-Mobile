import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Dimensions, Animated } from 'react-native';
import { ArrowLeft, ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width: screenWidth } = Dimensions.get('window');

interface IncomeItem {
  id: number;
  project: string;
  amount: string;
  type: string;
  date: string;
}

export default function IncomeOverviewScreen({ onBack, onNavigateToSources }: { onBack: () => void; onNavigateToSources: () => void }) {
  const router = useRouter();
  const [activeCardIndex, setActiveCardIndex] = React.useState(0);
  const [selectedYear, setSelectedYear] = React.useState('2025');
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const scrollViewRef = React.useRef<ScrollView>(null);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({ x: (screenWidth - 48) * 1, animated: true });
        setActiveCardIndex(1);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);
    
  const incomeData: IncomeItem[] = [
    {
      id: 1,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: 'Today'
    },
    {
      id: 2,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: 'Today'
    },
    {
      id: 3,
      project: 'Referral Bonus',
      amount: 'LKR 50.00',
      type: 'Commission',
      date: 'Today'
    },
    {
      id: 4,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: 'Yesterday'
    },
    {
      id: 5,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: 'Yesterday'
    },
    {
      id: 6,
      project: 'Referral Bonus',
      amount: 'LKR 50.00',
      type: 'Commission',
      date: 'Yesterday'
    },
    {
      id: 7,
      project: 'Project A',
      amount: 'LKR 1500.00',
      type: 'Investment Return',
      date: '06 November'
    },
    {
      id: 8,
      project: 'Project B',
      amount: 'LKR 500.00',
      type: 'Profit Share',
      date: '06 November'
    }
  ];

  // Group income items by date
  const groupedIncome = incomeData.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = [];
    }
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, IncomeItem[]>);

  // Mock chart data for monthly income - different data for different years
  const yearlyData = {
    '2023': [
      { month: 'Jan', amount: 20000 },
      { month: 'Feb', amount: 45000 },
      { month: 'Mar', amount: 35000 },
      { month: 'Apr', amount: 28000 },
      { month: 'May', amount: 40000 },
      { month: 'Jun', amount: 55000 },
      { month: 'Jul', amount: 45000 },
      { month: 'Aug', amount: 60000 },
      { month: 'Sep', amount: 50000 },
    ],
    '2024': [
      { month: 'Jan', amount: 22000 },
      { month: 'Feb', amount: 55000 },
      { month: 'Mar', amount: 45000 },
      { month: 'Apr', amount: 32000 },
      { month: 'May', amount: 42000 },
      { month: 'Jun', amount: 70000 },
      { month: 'Jul', amount: 58000 },
      { month: 'Aug', amount: 72000 },
      { month: 'Sep', amount: 60000 },
    ],
    '2025': [
      { month: 'Jan', amount: 25000 },
      { month: 'Feb', amount: 65000 },
      { month: 'Mar', amount: 55000 },
      { month: 'Apr', amount: 30000 },
      { month: 'May', amount: 45000 },
      { month: 'Jun', amount: 85000 },
      { month: 'Jul', amount: 65000 },
      { month: 'Aug', amount: 80000 },
      { month: 'Sep', amount: 65000 },
    ]
  };

  const monthlyData = yearlyData[selectedYear as keyof typeof yearlyData] || yearlyData['2025'];
  const maxAmount = Math.max(...monthlyData.map(item => item.amount));

  const years = ['2023', '2024', '2025'];
  const currentYearIndex = years.indexOf(selectedYear);

  const handlePreviousYear = () => {
    if (currentYearIndex > 0) {
      setSelectedYear(years[currentYearIndex - 1]);
    }
  };

  const handleNextYear = () => {
    if (currentYearIndex < years.length - 1) {
      setSelectedYear(years[currentYearIndex + 1]);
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
          Income Overview
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Income Cards Carousel */}
        <View style={{ paddingTop: 24 }}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false }
            )}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / (screenWidth - 48));
              setActiveCardIndex(index);
            }}
            decelerationRate="fast"
            snapToInterval={screenWidth - 48}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {/* Total Income Card */}
            <View style={{ width: screenWidth - 48, marginRight: 16 }}>
              <View style={{
                backgroundColor: '#1e3a8a',
                borderRadius: 24,
                padding: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 12,
                elevation: 5,
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 200
              }}>
                {/* Decorative circles */}
                <View style={{
                  position: 'absolute',
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }} />
                <View style={{
                  position: 'absolute',
                  bottom: -30,
                  left: -30,
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)'
                }} />

                {/* Icon */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 16
                }}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <Text style={{ fontSize: 24, color: '#1e3a8a' }}>💰</Text>
                  </View>
                </View>

                <Text style={{ 
                  fontSize: 16, 
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: 8,
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  Total Income
                </Text>
                
                {/* Amount with small LKR */}
                <View style={{ 
                  flexDirection: 'row', 
                  alignItems: 'baseline',
                  marginBottom: 4
                }}>
                  <Text style={{ 
                    fontSize: 36, 
                    fontWeight: 'bold', 
                    color: '#ffffff',
                    textAlign: 'center'
                  }}>
                    415,708.20
                  </Text>
                  <Text style={{ 
                    fontSize: 16, 
                    color: 'rgba(255, 255, 255, 0.7)',
                    marginLeft: 4,
                    fontWeight: '500'
                  }}>
                    LKR
                  </Text>
                </View>
                
                <Text style={{ 
                  fontSize: 14, 
                  color: 'rgba(255, 255, 255, 0.7)',
                  textAlign: 'center'
                }}>
                  2025
                </Text>
              </View>
            </View>

            {/* Monthly Income Card */}
            <View style={{ width: screenWidth - 48 }}>
              <View style={{
                backgroundColor: '#991b1b',
                borderRadius: 24,
                padding: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 12,
                elevation: 5,
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 200
              }}>
                {/* Decorative circles */}
                <View style={{
                  position: 'absolute',
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }} />
                <View style={{
                  position: 'absolute',
                  bottom: -30,
                  left: -30,
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)'
                }} />

                {/* Icon */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 16
                }}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <Text style={{ fontSize: 24, color: '#991b1b' }}>📅</Text>
                  </View>
                </View>

                <Text style={{ 
                  fontSize: 16, 
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: 8,
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  Monthly Income
                </Text>
                
                {/* Amount with small LKR */}
                <View style={{ 
                  flexDirection: 'row', 
                  alignItems: 'baseline',
                  marginBottom: 4
                }}>
                  <Text style={{ 
                    fontSize: 36, 
                    fontWeight: 'bold', 
                    color: '#ffffff',
                    textAlign: 'center'
                  }}>
                    3,708.20
                  </Text>
                  <Text style={{ 
                    fontSize: 16, 
                    color: 'rgba(255, 255, 255, 0.7)',
                    marginLeft: 4,
                    fontWeight: '500'
                  }}>
                    LKR
                  </Text>
                </View>
                
                <Text style={{ 
                  fontSize: 14, 
                  color: 'rgba(255, 255, 255, 0.7)',
                  textAlign: 'center'
                }}>
                  2025
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* Pagination Dots */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 16
          }}>
            {[0, 1].map((_, index) => (
              <View
                key={index}
                style={{
                  width: index === activeCardIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: index === activeCardIndex ? '#3b82f6' : '#d1d5db',
                  marginHorizontal: 4
                }}
              />
            ))}
          </View>
        </View>

        {/* Year Selector and Chart Section */}
        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          {/* Year Selector - Previous/Next Style */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16
          }}>
            <Text style={{ 
              fontSize: 18, 
              fontWeight: 'bold', 
              color: '#111827'
            }}>
              Monthly Overview
            </Text>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: 'white',
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#e5e7eb',
              paddingHorizontal: 8,
              paddingVertical: 4
            }}>
              <TouchableOpacity 
                onPress={handlePreviousYear}
                disabled={currentYearIndex === 0}
                style={{
                  padding: 4,
                  opacity: currentYearIndex === 0 ? 0.3 : 1
                }}
              >
                <ChevronLeft size={16} color="#6b7280" />
              </TouchableOpacity>
              
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '600', 
                color: '#111827',
                marginHorizontal: 12,
                minWidth: 40,
                textAlign: 'center'
              }}>
                {selectedYear}
              </Text>
              
              <TouchableOpacity 
                onPress={handleNextYear}
                disabled={currentYearIndex === years.length - 1}
                style={{
                  padding: 4,
                  opacity: currentYearIndex === years.length - 1 ? 0.3 : 1
                }}
              >
                <ChevronRight size={16} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Chart */}
          <View style={{
            backgroundColor: 'white',
            borderRadius: 24,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3
          }}>
            {/* Y-axis labels and chart */}
            <View style={{ flexDirection: 'row', height: 200 }}>
              {/* Y-axis labels */}
              <View style={{ marginRight: 12, justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>
                  {maxAmount.toLocaleString()}
                </Text>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.75).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.5).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.25).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>0</Text>
              </View>

              {/* Chart bars */}
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                {monthlyData.map((item, index) => (
                  <View key={index} style={{ alignItems: 'center', flex: 1 }}>
                    <View
                      style={{
                        width: 10,
                        height: (item.amount / maxAmount) * 160,
                        backgroundColor: '#3b82f6',
                        borderRadius: 10,
                        marginBottom: 8
                      }}
                    />
                    <Text style={{ fontSize: 12, color: '#6b7280' }}>{item.month}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Income Sources Header */}
        <View style={{ 
          paddingHorizontal: 24, 
          marginTop: 32,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Text style={{ 
            fontSize: 20, 
            fontWeight: 'bold', 
            color: '#111827'
          }}>
            Income Sources
          </Text>
          <TouchableOpacity 
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={onNavigateToSources}
          >
            <Text style={{ 
              fontSize: 14, 
              fontWeight: '600', 
              color: '#3b82f6',
              marginRight: 4
            }}>
              View all
            </Text>
            <ChevronRight size={16} color="#3b82f6" />
          </TouchableOpacity>
        </View>

        {/* Income List by Date */}
        <View style={{ paddingHorizontal: 24, marginTop: 16, paddingBottom: 100 }}>
          {Object.entries(groupedIncome).map(([date, items]) => (
            <View key={date} style={{ marginBottom: 24 }}>
              {/* Date Header */}
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '600', 
                color: '#6b7280',
                marginBottom: 12,
                textAlign: 'center'
              }}>
                {date}
              </Text>

              {/* Income Items */}
              {items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => router.push('/wallet/InvestmentReturnPage' as any)}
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
                      fontSize: 14, 
                      color: '#6b7280'
                    }}>
                      {item.type}
                    </Text>
                  </View>
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: 'bold', 
                    color: '#10b981'
                  }}>
                    {item.amount}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}