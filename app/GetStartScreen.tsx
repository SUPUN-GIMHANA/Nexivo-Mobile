import React from 'react';
import { ImageBackground, StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function GetStartScreen() {
  const { width, height } = Dimensions.get("window");

 const router = useRouter();


 const handleGetStarted = () => {
   router.replace("/auth/LoginScreen");
 };

   const hp = (v: number) => (height * v) / 100;
 const wp = (v: number) => (width * v) / 100;
  return (
    <>
      <ImageBackground
        source={require('assets/images/bg.png')}
        style={StyleSheet.absoluteFillObject} 
        resizeMode="cover"
      />
      <StatusBar style="dark" translucent backgroundColor="transparent" />
  <SafeAreaView style={{ flex: 1, justifyContent: 'flex-end' }}>
        <SafeAreaView
        style={{
         height: hp(35),         
         paddingHorizontal: wp(5),
         paddingVertical: hp(3),
         position: 'absolute',
         left: 0,
         right: 0,
         bottom: -hp(3),
       }}
       className='w-full bg-white rounded-t-[40] flex justify-center'
     >
       <Text
         style={{ fontSize: wp(10) }}
         className="text-black font-bold"
       >
         Powering Local Dreams
       </Text>


       <View className='flex flex-row justify-between items-center mt-4'>
         <Text
           style={{ fontSize: wp(4) }}
           className='flex-1 text-gray-600 mr-4'
         >
           Connect investors with real projects, securely.
         </Text>


         <TouchableOpacity
           onPress={handleGetStarted}
           style={{
             paddingVertical: hp(1.5),
             paddingHorizontal: wp(6),
           }}
           className='bg-[#112486] rounded-xl'
         >
           <Text style={{ fontSize: wp(4) }} className='text-white'>
             Get Started
           </Text>
         </TouchableOpacity>
       </View>
     </SafeAreaView>
      </SafeAreaView>
    </>
  );
}
