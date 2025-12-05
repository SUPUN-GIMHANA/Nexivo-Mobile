import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import BackComponent from 'components/BackComponent'
import { StatusBar } from 'expo-status-bar'
import { useRouter } from 'expo-router'
import { privacyPolicyData, privacyPolicyLastUpdated } from 'data/PrivacyPolicyData'

const PrivacyPolicyScreen = () => {
    const router = useRouter();
    const [isEnable, setEnable] = useState(false);

    const renderSection = (section: any, index: number) => {
        return (
            <View key={index} className="mb-6">
                <Text className='mt-4 mb-2 text-lg font-bold'>{section.title}</Text>
                <Text className='mb-3 text-justify text-gray-600'>
                    {section.content}
                </Text>
                {section.subsections && section.subsections.map((subsection: string, subIndex: number) => (
                    <Text key={subIndex} className='mb-2 ml-2 text-justify text-gray-600'>
                        {subsection.split('\n').map((line, lineIndex) => (
                            <Text key={lineIndex}>
                                {line}
                                {lineIndex < subsection.split('\n').length - 1 && '\n'}
                            </Text>
                        ))}
                    </Text>
                ))}
            </View>
        );
    };

    // Custom Checkbox Component
    const CustomCheckbox = ({ checked, onToggle }: { checked: boolean; onToggle: () => void }) => {
        return (
            <TouchableOpacity onPress={onToggle} className="flex items-center justify-center w-6 h-6 border-2 border-gray-400 rounded-md">
                {checked && <View className="w-3 h-3 bg-[#112486] rounded-sm" />}
            </TouchableOpacity>
        );
    };

    return (
        <>
            <View className='flex items-center justify-start w-screen h-screen'>
                <BackComponent
                    onBackClick={() => router.replace("/auth/ProfileTypeScreen")}
                    label="Privacy Policy - The Investor"
                    comment={`Updated on ${privacyPolicyLastUpdated}`}
                />

                <ScrollView className='flex-1 w-full p-10 px-6'>
                    {privacyPolicyData.map((section, index) =>
                        renderSection(section, index)
                    )}
                </ScrollView>

                <View className='w-full h-20 pl-[50px] pr-12 pt-10 flex justify-center items-start flex-row gap-2'>
                    <CustomCheckbox
                        checked={isEnable}
                        onToggle={() => setEnable(!isEnable)}
                    />
                    <Text className='font-bold text-gray-600'>
                        I have read and agree to the Privacy Policy and Terms of Service.
                    </Text>
                </View>

                {isEnable ? (
                    <View className='w-full p-10'>
                        <TouchableOpacity
                            onPress={() => router.push("/auth/signup/SignUpScreen")}
                            className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                        >
                            <Text className='text-xl font-bold text-white'>Next</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View className='w-full p-10'>
                        <TouchableOpacity
                            className='bg-[#32323327] w-full h-16 flex justify-center items-center rounded-xl'
                            disabled
                        >
                            <Text className='text-xl font-bold text-gray-500'>Next</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default PrivacyPolicyScreen