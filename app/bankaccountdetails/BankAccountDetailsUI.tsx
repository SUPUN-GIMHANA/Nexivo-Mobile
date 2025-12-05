import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, ScrollView, KeyboardAvoidingView, Platform, ImageBackground } from 'react-native';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import InputComponent from 'components/InputComponent';

export default function BankAccountDetailsUI() {
    const router = useRouter()
    const [accountNumber, setAccountNumber] = useState('');
    const [bankName, setBankName] = useState('');
    const [city, setCity] = useState('');
    const [taxId, setTaxId] = useState('');

    const handleSignUp = () => {
        console.log({
            accountNumber,
            bankName,
            city,
            taxId
        });
        // Add your sign up logic here
    };

    const handleBack = () => {
        // Add navigation logic
        router.replace("/auth/PrivacyPolicyScreen")
    };

    return (
        <View className='flex items-center justify-start w-screen h-screen bg-white'>
            <StatusBar barStyle="dark-content" />

            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', alignItems: 'center' }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View className='flex items-center justify-start w-screen h-full'>
                        {/* Header Section */}
                        <ImageBackground
                            source={require('assets/images/patern.png')}
                            className='relative flex items-center justify-center w-full h-52'
                        >
                            <View className="absolute w-full h-full bg-white/70" />
                            <View className='absolute top-0 w-full'>
                                <BackComponent
                                    onBackClick={() => handleBack}
                                    label=""
                                />
                            </View>
                            <View className='flex items-center justify-center w-full'>
                                <Text className='text-[40px] font-bold text-[#112486] pt-14'>
                                    Bank Account Details
                                </Text>
                                <Text className='text-xl italic text-gray-500'>For Receiving Founds</Text>
                            </View>
                        </ImageBackground>
                    </View>

                    {/* Form */}
                    <View className="flex-1 px-5">
                        {/* Account Number */}
                        <View className="mb-5">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Account Number
                            </Text>
                            <TextInput
                                className="bg-gray-50 rounded-lg px-4 py-3.5 text-base text-gray-800 border border-gray-200"
                                placeholder="Enter your account number"
                                placeholderTextColor="#9CA3AF"
                                value={accountNumber}
                                onChangeText={setAccountNumber}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Bank Name and City */}
                        <View className="flex-row justify-between gap-3 mb-5">
                            <View className="flex-1">
                                <Text className="mb-2 text-sm font-medium text-gray-700">
                                    Bank Name
                                </Text>
                                <InputComponent
                                    className="bg-gray-50 rounded-lg px-4 py-3.5 text-base text-gray-800 border border-gray-200"
                                    placeholder="bank name"
                                    placeholderTextColor="#9CA3AF"
                                    value={bankName}
                                    validate='TEXT'
                                    onValueChange={setBankName} label='Bank Name' />
                            </View>

                            <View className="flex-1">
                                <Text className="mb-2 text-sm font-medium text-gray-700">
                                    City
                                </Text>
                                <InputComponent
                                    className="bg-gray-50 rounded-lg px-4 py-3.5 text-base text-gray-800 border border-gray-200"
                                    placeholder="city"
                                    placeholderTextColor="#9CA3AF"
                                    value={city}
                                    validate='TEXT'
                                    onValueChange={setCity}
                                    label='City' />
                            </View>
                        </View>

                        {/* Tax ID / VAT Number */}
                        <View className="mb-5">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Tax ID / VAT Number
                            </Text>
                            <InputComponent
                                className="bg-gray-50 rounded-lg px-4 py-3.5 text-base text-gray-800 border border-gray-200"
                                placeholder="Enter your tax id / vat number"
                                placeholderTextColor="#9CA3AF"
                                value={taxId}
                                onValueChange={setTaxId}
                                label='Tax ID / VAT Number' />
                        </View>
                    </View>

                    {/* Submit Button */}
                    <View className="px-5 pt-4 pb-8">
                        <TouchableOpacity
                            className="bg-[#1B2B5E] rounded-xl py-4 items-center active:opacity-80"
                            onPress={handleSignUp}
                            activeOpacity={0.8}
                        >
                            <Text className="text-base font-semibold text-white">
                                Sing Up as a Project Owner
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}