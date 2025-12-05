// import React from 'react';
// import { 
//   View, 
//   Text, 
//   ScrollView, 
//   TouchableOpacity,
//   SafeAreaView,
//   Dimensions
// } from 'react-native';
// import { ArrowLeft } from 'lucide-react-native';

// const { width: screenWidth } = Dimensions.get('window');

// interface ProfitLossItem {
//   id: number;
//   project: string;
//   amount: string;
//   type: 'Profit' | 'Loss';
//   date: string;
//   icon: string;
// }

// export default function LostProfitScreen({ onBack }: { onBack: () => void }) {
//   const profitLossData: ProfitLossItem[] = [
//     {
//       id: 1,
//       project: 'Project A',
//       amount: '+LKR 1500.00',
//       type: 'Profit',
//       date: 'Today',
//       icon: '💎'
//     },
//     {
//       id: 2,
//       project: 'Project B',
//       amount: '-LKR 500.00',
//       type: 'Loss',
//       date: 'Today',
//       icon: '💎'
//     },
//     {
//       id: 3,
//       project: 'Project C',
//       amount: '+LKR 1500.00',
//       type: 'Profit',
//       date: 'Today',
//       icon: '💎'
//     },
//     {
//       id: 4,
//       project: 'Project A',
//       amount: '+LKR 1500.00',
//       type: 'Profit',
//       date: 'Yesterday',
//       icon: '💎'
//     },
//     {
//       id: 5,
//       project: 'Project B',
//       amount: '-LKR 500.00',
//       type: 'Loss',
//       date: 'Yesterday',
//       icon: '💎'
//     },
//     {
//       id: 6,
//       project: 'Project C',
//       amount: '+LKR 1500.00',
//       type: 'Profit',
//       date: 'Yesterday',
//       icon: '💎'
//     }
//   ];

//   // Group items by date
//   const groupedData = profitLossData.reduce((acc, item) => {
//     if (!acc[item.date]) {
//       acc[item.date] = [];
//     }
//     acc[item.date].push(item);
//     return acc;
//   }, {} as Record<string, ProfitLossItem[]>);

//   // Mock chart data for monthly profit/loss
//   const monthlyData = [
//     { month: 'Jan', profit: 50000, loss: 35000 },
//     { month: 'Feb', profit: 145000, loss: 55000 },
//     { month: 'Mar', profit: 45000, loss: 38000 },
//     { month: 'Apr', profit: 210000, loss: 15000 },
//     { month: 'May', profit: 50000, loss: 65000 },
//     { month: 'Jun', profit: 45000, loss: 42000 },
//     { month: 'Jul', profit: 310000, loss: 65000 },
//     { month: 'Aug', profit: 340000, loss: 52000 },
//     { month: 'Sep', profit: 375000, loss: 48000 },
//   ];

//   const maxAmount = Math.max(...monthlyData.map(item => Math.max(item.profit, item.loss)));

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
//       {/* Header */}
//       <View style={{ 
//         backgroundColor: 'white',
//         paddingHorizontal: 24,
//         paddingVertical: 16,
//         flexDirection: 'row',
//         alignItems: 'center',
//         borderBottomWidth: 1,
//         borderBottomColor: '#e5e7eb'
//       }}>
//         <TouchableOpacity 
//           onPress={onBack}
//           style={{ 
//             width: 40, 
//             height: 40, 
//             justifyContent: 'center', 
//             alignItems: 'center',
//             marginRight: 16
//           }}
//         >
//           <ArrowLeft size={24} color="#111827" />
//         </TouchableOpacity>
//         <Text style={{ 
//           fontSize: 20, 
//           fontWeight: 'bold', 
//           color: '#111827',
//           flex: 1
//         }}>
//           Lost & Profit
//         </Text>
//       </View>

//       <ScrollView style={{ flex: 1 }}>
//         {/* Total Invest Card */}
//         <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
//           <View style={{
//             // Use react-native-linear-gradient for gradients; backgroundColor is the RN-compatible fallback
//             backgroundColor: '#1e3a8a',
//             borderRadius: 24,
//             padding: 32,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 4 },
//             shadowOpacity: 0.15,
//             shadowRadius: 12,
//             elevation: 5,
//             overflow: 'hidden',
//             alignItems: 'center'
//           }}>
//             {/* Decorative circles */}
//             <View style={{
//               position: 'absolute',
//               top: -40,
//               right: -40,
//               width: 120,
//               height: 120,
//               borderRadius: 60,
//               backgroundColor: 'rgba(255, 255, 255, 0.1)'
//             }} />
//             <View style={{
//               position: 'absolute',
//               bottom: -30,
//               left: -30,
//               width: 100,
//               height: 100,
//               borderRadius: 50,
//               backgroundColor: 'rgba(255, 255, 255, 0.08)'
//             }} />

//             {/* Icon */}
//             <View style={{
//               width: 64,
//               height: 64,
//               borderRadius: 32,
//               backgroundColor: 'rgba(255, 255, 255, 0.2)',
//               justifyContent: 'center',
//               alignItems: 'center',
//               marginBottom: 16
//             }}>
//               <View style={{
//                 width: 48,
//                 height: 48,
//                 borderRadius: 24,
//                 backgroundColor: 'rgba(255, 255, 255, 0.9)',
//                 justifyContent: 'center',
//                 alignItems: 'center'
//               }}>
//                 <Text style={{ fontSize: 28, color: '#1e3a8a' }}>💼</Text>
//               </View>
//             </View>

//             <Text style={{ 
//               fontSize: 16, 
//               color: 'rgba(255, 255, 255, 0.8)',
//               marginBottom: 8,
//               fontWeight: '500'
//             }}>
//               Total Invest
//             </Text>
//             <Text style={{ 
//               fontSize: 40, 
//               fontWeight: 'bold', 
//               color: '#ffffff'
//             }}>
//               100,000.00
//               <Text style={{ fontSize: 16 }}>LKR</Text>
//             </Text>
//           </View>
//         </View>

//         {/* Profit & Loss Summary */}
//         <View style={{ 
//           paddingHorizontal: 24, 
//           marginTop: 24,
//           flexDirection: 'row',
//           justifyContent: 'space-between',
//           alignItems: 'center'
//         }}>
//           {/* Total Profit */}
//           <View style={{ alignItems: 'center', flex: 1 }}>
//             <Text style={{ 
//               fontSize: 14, 
//               color: '#6b7280',
//               marginBottom: 8,
//               fontWeight: '500'
//             }}>
//               Total Profit
//             </Text>
//             <Text style={{ 
//               fontSize: 20, 
//               fontWeight: 'bold', 
//               color: '#10b981'
//             }}>
//               25,000 LKR
//             </Text>
//           </View>

//           {/* Divider */}
//           <View style={{
//             width: 1,
//             height: 40,
//             backgroundColor: '#d1d5db'
//           }} />

//           {/* Total Lost */}
//           <View style={{ alignItems: 'center', flex: 1 }}>
//             <Text style={{ 
//               fontSize: 14, 
//               color: '#6b7280',
//               marginBottom: 8,
//               fontWeight: '500'
//             }}>
//               Total Lost
//             </Text>
//             <Text style={{ 
//               fontSize: 20, 
//               fontWeight: 'bold', 
//               color: '#ef4444'
//             }}>
//               5,000 LKR
//             </Text>
//           </View>
//         </View>

//         {/* Chart Section */}
//         <View style={{ paddingHorizontal: 24, marginTop: 32 }}>
//           <View style={{
//             backgroundColor: 'white',
//             borderRadius: 24,
//             padding: 24,
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.05,
//             shadowRadius: 8,
//             elevation: 3
//           }}>
//             {/* Y-axis labels and chart */}
//             <View style={{ flexDirection: 'row', height: 220 }}>
//               {/* Y-axis labels */}
//               <View style={{ marginRight: 12, justifyContent: 'space-between', paddingVertical: 10 }}>
//                 <Text style={{ fontSize: 11, color: '#6b7280' }}>100,000</Text>
//                 <Text style={{ fontSize: 11, color: '#6b7280' }}>75,000</Text>
//                 <Text style={{ fontSize: 11, color: '#6b7280' }}>50,000</Text>
//                 <Text style={{ fontSize: 11, color: '#6b7280' }}>25,000</Text>
//                 <Text style={{ fontSize: 11, color: '#6b7280' }}>0</Text>
//               </View>

//               {/* Chart bars */}
//               <View style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
//                 {monthlyData.map((item, index) => (
//                   <View key={index} style={{ alignItems: 'center', flex: 1 }}>
//                     <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 180, gap: 2 }}>
//                       {/* Profit Bar */}
//                       <View
//                         style={{
//                           width: 8,
//                           height: (item.profit / maxAmount) * 170,
//                           backgroundColor: '#1e40af',
//                           borderRadius: 4
//                         }}
//                       />
//                       {/* Loss Bar */}
//                       <View
//                         style={{
//                           width: 8,
//                           height: (item.loss / maxAmount) * 170,
//                           backgroundColor: '#dc2626',
//                           borderRadius: 4
//                         }}
//                       />
//                     </View>
//                     <Text style={{ fontSize: 10, color: '#6b7280', marginTop: 8 }}>{item.month}</Text>
//                   </View>
//                 ))}
//               </View>
//             </View>
//           </View>
//         </View>

//         {/* Lost & Profits Header */}
//         <View style={{ 
//           paddingHorizontal: 24, 
//           marginTop: 32,
//           flexDirection: 'row',
//           justifyContent: 'space-between',
//           alignItems: 'center'
//         }}>
//           <Text style={{ 
//             fontSize: 20, 
//             fontWeight: 'bold', 
//             color: '#111827'
//           }}>
//             Lost & Profits
//           </Text>
//           <TouchableOpacity>
//             <Text style={{ 
//               fontSize: 14, 
//               fontWeight: '600', 
//               color: '#3b82f6'
//             }}>
//               view all
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Profit/Loss List by Date */}
//         <View style={{ paddingHorizontal: 24, marginTop: 16, paddingBottom: 100 }}>
//           {Object.entries(groupedData).map(([date, items]) => (
//             <View key={date} style={{ marginBottom: 24 }}>
//               {/* Date Header */}
//               <Text style={{ 
//                 fontSize: 14, 
//                 fontWeight: '500', 
//                 color: '#9ca3af',
//                 marginBottom: 16,
//                 textAlign: 'center'
//               }}>
//                 {date}
//               </Text>

//               {/* Items */}
//               {items.map((item) => (
//                 <View
//                   key={item.id}
//                   style={{
//                     backgroundColor: 'white',
//                     borderRadius: 16,
//                     padding: 16,
//                     marginBottom: 12,
//                     flexDirection: 'row',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     shadowColor: '#000',
//                     shadowOffset: { width: 0, height: 1 },
//                     shadowOpacity: 0.05,
//                     shadowRadius: 4,
//                     elevation: 2
//                   }}
//                 >
//                   <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
//                     {/* Icon Container */}
//                     <View style={{
//                       width: 48,
//                       height: 48,
//                       borderRadius: 12,
//                       backgroundColor: '#f0fdf4',
//                       justifyContent: 'center',
//                       alignItems: 'center',
//                       marginRight: 12
//                     }}>
//                       <Text style={{ fontSize: 24 }}>{item.icon}</Text>
//                     </View>

//                     {/* Project Info */}
//                     <View style={{ flex: 1 }}>
//                       <Text style={{ 
//                         fontSize: 16, 
//                         fontWeight: '600', 
//                         color: '#111827',
//                         marginBottom: 4
//                       }}>
//                         {item.project}
//                       </Text>
//                       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                         <Text style={{ 
//                           fontSize: 13, 
//                           color: '#6b7280'
//                         }}>
//                           {item.type}
//                         </Text>
//                         <Text style={{ 
//                           fontSize: 13, 
//                           color: '#9ca3af',
//                           marginLeft: 4
//                         }}>
//                           😊
//                         </Text>
//                       </View>
//                     </View>
//                   </View>

//                   {/* Amount */}
//                   <Text style={{ 
//                     fontSize: 16, 
//                     fontWeight: 'bold', 
//                     color: item.type === 'Profit' ? '#10b981' : '#ef4444'
//                   }}>
//                     {item.amount}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           ))}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated
} from 'react-native';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react-native';

const { width: screenWidth } = Dimensions.get('window');

interface ProfitLossItem {
  id: number;
  project: string;
  amount: string;
  type: 'Profit' | 'Loss';
  date: string;
  icon: string;
}

export default function LostProfitScreen({ onBack }: { onBack: () => void }) {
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

  const profitLossData: ProfitLossItem[] = [
    {
      id: 1,
      project: 'Project A',
      amount: '+LKR 1500.00',
      type: 'Profit',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 2,
      project: 'Project B',
      amount: '-LKR 500.00',
      type: 'Loss',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 3,
      project: 'Project C',
      amount: '+LKR 1500.00',
      type: 'Profit',
      date: 'Today',
      icon: '💎'
    },
    {
      id: 4,
      project: 'Project A',
      amount: '+LKR 1500.00',
      type: 'Profit',
      date: 'Yesterday',
      icon: '💎'
    },
    {
      id: 5,
      project: 'Project B',
      amount: '-LKR 500.00',
      type: 'Loss',
      date: 'Yesterday',
      icon: '💎'
    },
    {
      id: 6,
      project: 'Project C',
      amount: '+LKR 1500.00',
      type: 'Profit',
      date: 'Yesterday',
      icon: '💎'
    }
  ];

  // Group items by date
  const groupedData = profitLossData.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = [];
    }
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, ProfitLossItem[]>);

  // Mock chart data for monthly profit/loss
  const yearlyData = {
    '2023': [
      { month: 'Jan', profit: 25000, loss: 15000 },
      { month: 'Feb', profit: 75000, loss: 25000 },
      { month: 'Mar', profit: 35000, loss: 18000 },
      { month: 'Apr', profit: 120000, loss: 10000 },
      { month: 'May', profit: 30000, loss: 35000 },
      { month: 'Jun', profit: 35000, loss: 22000 },
      { month: 'Jul', profit: 180000, loss: 35000 },
      { month: 'Aug', profit: 200000, loss: 32000 },
      { month: 'Sep', profit: 225000, loss: 28000 },
    ],
    '2024': [
      { month: 'Jan', profit: 35000, loss: 20000 },
      { month: 'Feb', profit: 95000, loss: 35000 },
      { month: 'Mar', profit: 45000, loss: 25000 },
      { month: 'Apr', profit: 150000, loss: 12000 },
      { month: 'May', profit: 40000, loss: 45000 },
      { month: 'Jun', profit: 40000, loss: 30000 },
      { month: 'Jul', profit: 230000, loss: 45000 },
      { month: 'Aug', profit: 260000, loss: 40000 },
      { month: 'Sep', profit: 290000, loss: 35000 },
    ],
    '2025': [
      { month: 'Jan', profit: 50000, loss: 35000 },
      { month: 'Feb', profit: 145000, loss: 55000 },
      { month: 'Mar', profit: 45000, loss: 38000 },
      { month: 'Apr', profit: 210000, loss: 15000 },
      { month: 'May', profit: 50000, loss: 65000 },
      { month: 'Jun', profit: 45000, loss: 42000 },
      { month: 'Jul', profit: 310000, loss: 65000 },
      { month: 'Aug', profit: 340000, loss: 52000 },
      { month: 'Sep', profit: 375000, loss: 48000 },
    ]
  };

  const monthlyData = yearlyData[selectedYear as keyof typeof yearlyData] || yearlyData['2025'];
  const maxAmount = Math.max(...monthlyData.map(item => Math.max(item.profit, item.loss)));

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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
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
          Lost & Profit
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Investment Cards Carousel */}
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
        {/* Total Invest Card */}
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
            alignItems: 'center', // Center all content
            justifyContent: 'center', // Center vertically
            minHeight: 200 // Ensure consistent height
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
                <Text style={{ fontSize: 24, color: '#1e3a8a' }}>💼</Text>
            </View>
            </View>

            <Text style={{ 
            fontSize: 16, 
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: 8,
            fontWeight: '500',
            textAlign: 'center' // Center text
            }}>
            Total Invest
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
                250,000.00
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
            textAlign: 'center' // Center text
            }}>
            2025
            </Text>
        </View>
        </View>

        {/* Total Profit Card */}
        <View style={{ width: screenWidth - 48, marginRight: 16 }}>
        <View style={{
            backgroundColor: '#065f46',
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
                <Text style={{ fontSize: 24, color: '#065f46' }}>📈</Text>
            </View>
            </View>

            <Text style={{ 
            fontSize: 16, 
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: 8,
            fontWeight: '500',
            textAlign: 'center'
            }}>
            Total Profit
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
                165,708.20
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

        {/* Total Lost Card */}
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
                <Text style={{ fontSize: 24, color: '#991b1b' }}>📉</Text>
            </View>
            </View>

            <Text style={{ 
            fontSize: 16, 
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: 8,
            fontWeight: '500',
            textAlign: 'center'
            }}>
            Total Lost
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
                15,000.00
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
            {[0, 1, 2].map((_, index) => (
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
          {/* Year Selector */}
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
            <View style={{ flexDirection: 'row', height: 220 }}>
              {/* Y-axis labels */}
              <View style={{ marginRight: 12, justifyContent: 'space-between', paddingVertical: 10 }}>
                <Text style={{ fontSize: 11, color: '#6b7280' }}>
                  {maxAmount.toLocaleString()}
                </Text>
                <Text style={{ fontSize: 11, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.75).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 11, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.5).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 11, color: '#6b7280' }}>
                  {Math.round(maxAmount * 0.25).toLocaleString()}
                </Text>
                <Text style={{ fontSize: 11, color: '#6b7280' }}>0</Text>
              </View>

              {/* Chart bars */}
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                {monthlyData.map((item, index) => (
                  <View key={index} style={{ alignItems: 'center', flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 180, gap: 2 }}>
                      {/* Profit Bar */}
                      <View
                        style={{
                          width: 8,
                          height: (item.profit / maxAmount) * 170,
                          backgroundColor: '#1e40af',
                          borderRadius: 4
                        }}
                      />
                      {/* Loss Bar */}
                      <View
                        style={{
                          width: 8,
                          height: (item.loss / maxAmount) * 170,
                          backgroundColor: '#dc2626',
                          borderRadius: 4
                        }}
                      />
                    </View>
                    <Text style={{ fontSize: 10, color: '#6b7280', marginTop: 8 }}>{item.month}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Lost & Profits Header */}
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
            Lost & Profits
          </Text>
          <TouchableOpacity>
            <Text style={{ 
              fontSize: 14, 
              fontWeight: '600', 
              color: '#3b82f6'
            }}>
              view all
            </Text>
          </TouchableOpacity>
        </View>

        {/* Profit/Loss List by Date */}
        <View style={{ paddingHorizontal: 24, marginTop: 16, paddingBottom: 100 }}>
          {Object.entries(groupedData).map(([date, items]) => (
            <View key={date} style={{ marginBottom: 24 }}>
              {/* Date Header */}
              <Text style={{ 
                fontSize: 14, 
                fontWeight: '500', 
                color: '#9ca3af',
                marginBottom: 16,
                textAlign: 'center'
              }}>
                {date}
              </Text>

              {/* Items */}
              {items.map((item) => (
                <View
                  key={item.id}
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
                    {/* Icon Container */}
                    <View style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: item.type === 'Profit' ? '#f0fdf4' : '#fef2f2',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: 12
                    }}>
                      <Text style={{ fontSize: 24 }}>{item.icon}</Text>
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
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ 
                          fontSize: 13, 
                          color: item.type === 'Profit' ? '#10b981' : '#ef4444',
                          fontWeight: '500'
                        }}>
                          {item.type}
                        </Text>
                        <Text style={{ 
                          fontSize: 13, 
                          color: '#9ca3af',
                          marginLeft: 4
                        }}>
                          {item.type === 'Profit' ? '😊' : '😔'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Amount */}
                  <Text style={{ 
                    fontSize: 16, 
                    fontWeight: 'bold', 
                    color: item.type === 'Profit' ? '#10b981' : '#ef4444'
                  }}>
                    {item.amount}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}