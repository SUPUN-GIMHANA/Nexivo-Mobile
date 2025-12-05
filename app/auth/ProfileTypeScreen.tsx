import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { useRouter } from 'expo-router'
import ProfileTypeCard from 'components/ProfileTypeCard'
import BackComponent from 'components/BackComponent'

const ProfileTypeScreen = () => {
    const [isUserType, setUserType] = useState<"INVESTOR" | "PROJECT_OWNER">("INVESTOR")
    const router = useRouter()

    const handleSelectType = (type: "INVESTOR" | "PROJECT_OWNER") => {
        setUserType(type)
    }

    return (
        <>
            <View className='w-screen h-screen flex justify-start items-center'>
                <BackComponent
                    onBackClick={() => router.replace("/auth/LoginScreen")}
                    label="Profile Type"
                    comment="Select your profile type according to your needs to invest or to raise funds."
                />

                <View className='w-full flex justify-center items-center'>
                    <ProfileTypeCard onSelectType={handleSelectType} />
                </View>
                <View className='w-full h-[100px]' />
                <View className='w-full p-10'>
                    <TouchableOpacity onPress={() => router.replace("/auth/PrivacyPolicyScreen")} className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'>
                        <Text className='text-white font-bold text-xl'>Next</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default ProfileTypeScreen