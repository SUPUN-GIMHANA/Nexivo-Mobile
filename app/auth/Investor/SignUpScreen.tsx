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
        // console.log("Full Name:", fullName)
        // console.log("Email:", email)
        // console.log("Phone:", phone)
        // console.log("Code:", phoneCode)
        // console.log("Address:", address)
        // console.log("Date of Birth:", dob ? dob.toDateString() : null)
        // console.log("Currency:", currency ? `${currency.symbol} - ${currency.code}` : `$ - USD`)
        // console.log("Password:", password)
        router.replace("/auth/Investor/SingUp2Screen")
    }

    return (
        <>
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View className='w-screen h-full flex justify-start items-center'>
                        {/* Header Section */}
                        <ImageBackground
                            source={require('assets/images/patern.png')}
                            className='flex justify-center items-center w-full h-52 relative'
                        >
                            <View className="absolute w-full h-full bg-white/70" />
                            <View className='w-full absolute top-0'>
                                <BackComponent
                                    onBackClick={() => router.replace("/auth/PrivacyPolicyScreen")}
                                    label=""
                                />
                            </View>
                            <View className=' ems-center'>
                                <Text className='text-[40px] font-bold text-[#112486] pt-14'>Create Account</Text>
                                <Text className='text-xl italic text-gray-500'>Create Investor Account</Text>
                            </View>
                        </ImageBackground>

                        {/* Form Section */}
                        <View className='w-full h-full items-center p-10'>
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
                            <View className='w-full flex flex-row justify-center items-center gap-2'>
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
                            <View className='w-full pt-10'>
                                <TouchableOpacity
                                    className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                                    onPress={handleNext}
                                >
                                    <Text className='text-white font-bold text-xl'>Next</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            <StatusBar style="dark" />
        </>
    )
}

export default SignUpScreen
