import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, TextInput, ScrollView, TextInputKeyPressEvent, ImageBackground } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import BackComponent from 'components/BackComponent'
import CodeInputComponent, { CodeInputRef } from 'components/CodeInputComponent'

const ActivateAccountUI = () => {
    const router = useRouter()
    const [code, setCode] = useState(['', '', '', '', ''])
    const [timer, setTimer] = useState(33)
    const inputRefs = useRef<(TextInput | null)[]>([])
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
        router.replace('/homepage/InvestmentApp');
    }

    const handleResend = () => {
        setTimer(33)
        setCode(['', '', '', '', ''])
        console.log('Resending code')
    }

    const handleBack = () => {
        router.replace("/auth/signup/SignUp2Screen")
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
                                    Activate Account
                                </Text>
                            </View>
                            <View className='px-3 py-10'>
                                <Text className='text-sm leading-5 text-center text-gray-600'>
                                    The 5 digit code has been sent to{'\n'}
                                    <Text className='font-semibold text-gray-800'>info@cypsolabs.com</Text>
                                    <Text className='text-gray-600'> (email or phone number)</Text>
                                    {'\n'}In case you don&apos;t find it in your INBOX, please check in{'\n'}
                                    SPAM and other folders. Please enter the code below.
                                </Text>

                            </View>
                        </ImageBackground>

                        {/* Content */}
                        <View className='flex-1 px-6 pt-8'>
                            {/* Description */}


                            {/* Activate Code Label */}
                            <Text className='mb-3 text-sm text-gray-600'>
                                Activate Code <Text className='text-red-500'>*</Text>
                            </Text>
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
                                <Text className='text-sm text-gray-600'>
                                    Didn&apos;t get the code?{' '}
                                    <Text className={timer > 0 ? 'text-gray-400' : 'text-[#1a2b88] font-semibold'}>
                                        Resend {timer > 0 ? `00:${timer.toString().padStart(2, '0')}` : ''}
                                    </Text>
                                </Text>
                            </TouchableOpacity>

                            {/* Verify Button */}
                            <TouchableOpacity
                                className='bg-[#1a2b88] w-full h-16 flex justify-center items-center rounded-xl'
                                onPress={handleVerify}
                            >
                                <Text className='text-lg font-semibold text-white'>Verify</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default ActivateAccountUI