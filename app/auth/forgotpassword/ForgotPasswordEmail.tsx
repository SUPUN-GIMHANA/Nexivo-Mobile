import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ImageBackground, ScrollView } from 'react-native'
import React, { useState } from 'react'
import BackComponent from 'components/BackComponent'
import { useRouter } from 'expo-router'
import InputComponent from 'components/InputComponent'
import { StatusBar } from 'expo-status-bar'

const ForgotPasswordEmail = () => {
    const router = useRouter()
    const [emailOrMobile, setEmailOrMobile] = useState("")

    const handleSendOTP = () => {
        router.replace("/auth/forgotpassword/ForgotPasswordCode");
    }

    const handleBack = () => {
        router.replace("/auth/LoginScreen");
    }

    return (
        <>
            <View className='flex items-center justify-start w-screen h-screen bg-white'>
                <KeyboardAvoidingView
                    className="flex-1 w-full"
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <ScrollView
                        className='w-screen h-screen'
                        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', alignItems: 'center' }}
                        keyboardShouldPersistTaps="handled"
                    >
                        <ImageBackground
                            source={require('assets/images/patern.png')}
                            className='flex justify-center items-center w-full h-[300px]'
                        >
                            <View className="absolute w-full h-full bg-white/70" />
                            <View className='absolute top-0 w-full'>
                                <BackComponent
                                    onBackClick={handleBack}
                                    label=""
                                />
                            </View>
                            <View className='flex items-center justify-center w-full'>
                                <Text className='text-[40px] font-bold text-[#112486] pt-14'>
                                    Forgot Password
                                </Text>
                            </View>
                        </ImageBackground>
                        <View className='items-center w-full h-full p-10'>
                            <InputComponent
                                label="Email / Mobile"
                                placeholder="Enter your email or mobile"
                                validate="TEXT"
                                value={emailOrMobile}
                                onValueChange={(val: string) => setEmailOrMobile(val)}
                            />

                            <View className='w-full pt-6'>
                                <TouchableOpacity
                                    className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                                    onPress={handleSendOTP}
                                >
                                    <Text className='text-lg font-bold text-white'>Send OTP</Text>
                                </TouchableOpacity>
                            </View>
                        </View>


                    </ScrollView>

                </KeyboardAvoidingView >

            </View>
            <StatusBar style="dark" />

        </>
    )
}

export default ForgotPasswordEmail