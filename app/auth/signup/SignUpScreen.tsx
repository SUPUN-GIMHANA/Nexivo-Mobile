import { View, Text, ImageBackground, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import BackComponent from 'components/BackComponent'
import { useRouter } from 'expo-router'
import InputComponent from 'components/InputComponent'
import ContactInputComponent from 'components/ContactInputComponent'
import DatePickerComponent from 'components/DatePickerComponent'
import CurrencyPickerComponent from 'components/CurrencyPickerComponent'
import { Currency } from 'data/CurrencyData'
import { StatusBar } from 'expo-status-bar'

const SignUpScreen = () => {
    const router = useRouter()

    // State for all inputs
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [phoneCode, setPhoneCode] = useState("+94")
    const [address, setAddress] = useState("")
    const [dob, setDob] = useState<Date | null>(null)
    const [currency, setCurrency] = useState<Currency | null>(null)
    const [password, setPassword] = useState("")

    const handleDateChange = (date: Date) => {
        setDob(date)
    }

    const handleNext = () => {
        router.replace("/auth/signup/SignUp2Screen")
    }

    return (
        <>
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >

                <View className='flex items-center justify-start w-full min-h-full'>
                    {/* Header Section */}
                    <ImageBackground
                        source={require('assets/images/patern.png')}
                        className='relative flex items-center justify-center w-full h-[270px]'
                    >
                        <View className="absolute w-full h-full bg-white/70" />
                        <View className='absolute top-0 w-full'>
                            <BackComponent
                                onBackClick={() => router.replace("/auth/PrivacyPolicyScreen")}
                                label=""
                            />
                        </View>
                        <View className='flex items-center justify-center w-full'>
                            <Text className='text-[40px] font-bold text-[#112486] pt-14'>Create Account</Text>
                            <Text className='text-xl italic text-gray-500'>Create Investor Account</Text>
                        </View>
                    </ImageBackground>
                    <ScrollView
                        className='flex-1 w-full'
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        bounces={false}
                    >
                        {/* Form Section */}
                        <View className='items-center w-full p-10 pb-24'>
                            <InputComponent
                                label="Full Name"
                                placeholder="Enter your Full Name"
                                validate="TEXT"
                                value={fullName}
                                onValueChange={(val: string) => setFullName(val)}
                            />
                            <InputComponent
                                label="Email"
                                placeholder="Enter your email here"
                                validate="EMAIL"
                                value={email}
                                onValueChange={(val: string) => setEmail(val)}
                            />
                            <ContactInputComponent
                                label="Mobile"
                                placeholder="Enter your phone number"
                                value={phone}
                                onValueChange={({ phone, code }) => {
                                    setPhone(phone)
                                    setPhoneCode(code)
                                }}
                            />
                            <InputComponent
                                label="Address"
                                placeholder="Enter your address"
                                validate="TEXT"
                                value={address}
                                onValueChange={(val: string) => setAddress(val)}
                            />
                            <View className='flex flex-row items-center justify-center w-full gap-2'>
                                <DatePickerComponent
                                    label="Date of Birth"
                                    value={dob}
                                    placeholder="Select your birth date"
                                    minimumDate={new Date(1900, 0, 1)}
                                    maximumDate={new Date()}
                                    onValueChange={handleDateChange}
                                />
                                <CurrencyPickerComponent
                                    label="Currency"
                                    value={currency}
                                    onValueChange={(c) => setCurrency(c)}
                                />
                            </View>
                            <InputComponent
                                label="Password"
                                placeholder="Enter your password"
                                validate="PASSWORD"
                                value={password}
                                onValueChange={(val: string) => setPassword(val)}
                            />
                            <View className='w-full pt-10 pb-5'>
                                <TouchableOpacity
                                    className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                                    onPress={handleNext}
                                >
                                    <Text className='text-xl font-bold text-white'>Next</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </View>

            </KeyboardAvoidingView>
            <StatusBar style="dark" />
        </>
    )
}

export default SignUpScreen