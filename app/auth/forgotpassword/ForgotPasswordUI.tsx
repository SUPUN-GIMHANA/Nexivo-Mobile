import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import BackComponent from 'components/BackComponent'
import InputComponent from 'components/InputComponent'

const ForgotPasswordUI = () => {
    const router = useRouter()
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const handleResetPassword = () => {
        if (!newPassword || !confirmPassword) {
            setError('Please fill in all fields')
            return
        }

        if (newPassword !== confirmPassword) {
            setError("Password doesn't match")
            return
        }

        if (newPassword.length < 8) {
            setError('Password must be at least 8 characters')
            return
        }

        setError('')
        console.log('Password reset successful')
        // Add password reset logic here
        router.replace('/auth/LoginScreen')
    }

    const handleBack = () => {
        router.replace('/auth/forgotpassword/ForgotPasswordCode');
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
                            {/* Header */}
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
                        {/* Content */}
                        <View className='flex-1 w-full px-6 pt-12'>
                            {/* Create New Password */}
                            <View className='mb-6'>
                                <Text className='mb-3 text-base font-medium text-gray-700'>
                                    Create New Password
                                </Text>
                                <View className='relative'>
                                    <InputComponent
                                        label=""
                                        placeholder="Enter your new password"
                                        validate="PASSWORD"
                                        value={newPassword}
                                        onValueChange={(val: string) => setNewPassword(val)}
                                    />
                                </View>
                            </View>

                            {/* Confirm Password */}
                            <View className='mb-8'>
                                <Text className='mb-3 text-base font-medium text-gray-700'>
                                    Confirm Password
                                </Text>
                                <View className='relative'>
                                    <InputComponent
                                        label=""
                                        placeholder="Confirm your new password"
                                        validate="PASSWORD"
                                        value={confirmPassword}
                                        onValueChange={(val: string) => setConfirmPassword(val)}
                                    />
                                </View>
                            </View>

                            {/* Reset Password Button */}
                            <TouchableOpacity
                                className='bg-[#1a2b88] w-full h-14 flex justify-center items-center rounded-xl mb-4'
                                onPress={handleResetPassword}
                            >
                                <Text className='text-lg font-semibold text-white'>Reset Password</Text>
                            </TouchableOpacity>

                            {/* Error Message */}
                            {error ? (
                                <Text className='text-sm text-center text-red-500'>
                                    {error}
                                </Text>
                            ) : null}
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default ForgotPasswordUI