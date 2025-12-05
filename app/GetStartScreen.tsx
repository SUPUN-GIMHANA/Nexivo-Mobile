import { View, Text, ImageBackground, TouchableOpacity, Alert, Linking, Platform } from 'react-native'
import React from 'react'
import { Link, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const GetStartScreen = () => {
  const router = useRouter()

  const handleGetStarted = () => {
    router.replace("/auth/LoginScreen")
  }

  return (
    <ImageBackground
      source={require('assets/images/bg.png')}
      className='flex justify-end items-center w-full h-full bg-cover'
    >
      <SafeAreaView className='w-full h-[256] bg-white rounded-t-[40] flex justify-center p-10'>
        <Text className="text-[#112486] text-[46px] font-bold">Powering Local Dreams</Text>
        <View className='flex flex-row justify-between items-center h-1/3 gap-5'>
          <Text className='w-[208px] text-gray-600'>Connect investors with real projects, securely.</Text>
          <TouchableOpacity
            onPress={handleGetStarted}
            className='h-[40px] bg-[#112486] flex justify-center items-center pl-14 pr-14 rounded-xl'
          >
            <Text className='text-white'>Get Started</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}

export default GetStartScreen