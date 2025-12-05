import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import BackComponent from 'components/BackComponent'
import CodeInputComponent, { CodeInputRef } from '../../../components/CodeInputComponent'

const ForgotPasswordCode = () => {
    const router = useRouter()
    const [code, setCode] = useState(['', '', '', '', ''])
    const [timer, setTimer] = useState(33)
    const codeInputRef = useRef<CodeInputRef>(null)

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prev => prev - 1)
            }, 1000)
            return () => clearInterval(interval)
        }
    }, [timer])

    const handleVerify = () => {
        // const fullCode = code.join('')
        // console.log('Verifying code:', fullCode)
        // Add verification logic here
        router.replace('/auth/forgotpassword/ForgotPasswordUI');
    }

    const handleResend = () => {
        setTimer(33)
        codeInputRef.current?.clear()
        console.log('Resending code')
    }

    const handleBack = () => {
        router.replace("/auth/forgotpassword/ForgotPasswordEmail")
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
                        contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-start', alignItems: 'center' }}
                        keyboardShouldPersistTaps="handled"
                    >
                        <ImageBackground
                            source={require('assets/images/patern.png')}
                            className='flex justify-center items-center w-full h-[300px]'
                        >
                            <View className="absolute w-full h-full bg-white/70" />
                            {/* Header Section */}
                                <View className='w-full px-3 pt-4'>
                                    <BackComponent
                                        onBackClick={handleBack}
                                        label=""
                                    />
                                </View>

                                <View className='flex items-center justify-center w-full mt-6'>
                                    <Text className='text-[36px] font-bold text-[#1a2b88]'>
                                        Forgot Password
                                    </Text>
                                </View>

                                <View className='px-8 mt-4 mb-6'>
                                    <Text className='text-[12px] leading-[18px] text-center text-gray-600'>
                                        The 5 digit code has been sent to{'\n'}
                                        <Text className='font-semibold text-[#1a2b88]'>info@cypsolabs.com</Text>
                                        <Text className='text-gray-600'> (email or phone number)</Text>
                                        {'\n'}In case you don&apos;t find it in your INBOX, please check in{'\n'}
                                        SPAM and other folders. Please enter the code below.
                                    </Text>
                                </View>
                        </ImageBackground>

                        {/* Content */}
                        <View className='flex-1 w-full px-6 mt-8'>
                            {/* Activate Code Label */}
                            <Text className='mb-4 font-semibold text-[13px] text-gray-600'>
                                Activate Code <Text className='text-red-500'>*</Text>
                            </Text>

                            {/* Code Input Component */}
                            <CodeInputComponent
                                ref={codeInputRef}
                                length={5}
                                value={code}
                                onChangeCode={setCode}
                                className='mb-6'
                            />

                            {/* Resend Code */}
                            <TouchableOpacity
                                onPress={handleResend}
                                disabled={timer > 0}
                                className='mb-8'
                            >
                                <Text className='text-[13px] text-gray-600'>
                                    Didn&apos;t get the code?{' '}
                                    <Text className={timer > 0 ? 'text-gray-400' : 'text-[#1a2b88] font-semibold'}>
                                        Resend {timer > 0 ? `00:${timer.toString().padStart(2, '0')}` : ''}
                                    </Text>
                                </Text>
                            </TouchableOpacity>

                            {/* Verify Button */}
                            <TouchableOpacity
                                className='bg-[#1a2b88] w-full h-14 flex justify-center items-center rounded-xl shadow-sm'
                                onPress={handleVerify}
                            >
                                <Text className='text-base font-semibold text-white'>Verify</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default ForgotPasswordCode