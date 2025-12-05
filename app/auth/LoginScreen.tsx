import { View, Text, ImageBackground, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import InputComponent from 'components/InputComponent'
import Checkbox from 'components/Checkbox'
import { useRouter } from 'expo-router'

const LoginScreen = () => {
    const router = useRouter()

    const onclickRegister = () => {
        router.replace("/auth/ProfileTypeScreen")
    }
    const onclickSignIn = () => {
        // Add your authentication logic here if needed
        router.push("/homepage/InvestmentApp")
        // OR use router.replace("/homepage/InvestmentApp") if you don't want back navigation
    }
    return (
        <>
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    className='w-screen h-screen'
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', alignItems: 'center' }}
                    keyboardShouldPersistTaps="handled"
                >
                    <ImageBackground
                        source={require('assets/images/patern.png')}
                        className='flex justify-center items-center w-full h-[500px]'
                    >
                        <View className="absolute w-full h-full bg-white/70" />
                        <Text className="text-[60px] text-[#112486] font-KarlaBold">
                            Nexivo
                        </Text>
                        <Text className="text-[20px] text-[#35353691] italic font-semibold">
                            Access account
                        </Text>
                    </ImageBackground>

                    <View className='items-center w-full h-full p-10'>
                        <InputComponent
                            label="Email"
                            placeholder="Enter your email here"
                            validate="EMAIL"
                            value={""}
                            onValueChange={(val: string, type: string) => console.log("Value:", val, "Type:", type)}
                        />

                        <InputComponent
                            label="Password"
                            placeholder="Enter your password"
                            validate="PASSWORD"
                            value={""}
                            onValueChange={(val: string, type: string) => console.log("Value:", val, "Type:", type)}
                        />
                        <View className='flex flex-row items-center justify-between w-full pt-3'>
                            <Checkbox />
                            <TouchableOpacity>
                                <Text className="text-[#00000093] font-semibold">Forget Password?</Text>
                            </TouchableOpacity>
                        </View>
                        <View className='w-full pt-10'>
                            <TouchableOpacity 
                                className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                                onPress={onclickSignIn}
                            >
                                <Text className='text-xl font-bold text-white'>Sign In</Text>
                            </TouchableOpacity>
                        </View>
                        <View className='flex flex-row items-center justify-center w-full pt-10'>
                            <Text className='text-lg font-bold text-gray-500'>Don’t have an account?
                            </Text>
                            <TouchableOpacity onPress={onclickRegister}>
                                <Text className='text-lg font-bold text-[#112486]'> Register</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            <StatusBar style="dark" />
        </>
    )
}

export default LoginScreen
