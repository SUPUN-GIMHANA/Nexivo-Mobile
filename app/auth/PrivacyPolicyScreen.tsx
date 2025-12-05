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
                <Text className='text-lg font-bold mt-4 mb-2'>{section.title}</Text>
                <Text className='text-gray-600 text-justify mb-3'>
                    {section.content}
                </Text>
                {section.subsections && section.subsections.map((subsection: string, subIndex: number) => (
                    <Text key={subIndex} className='text-gray-600 text-justify mb-2 ml-2'>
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
            <TouchableOpacity onPress={onToggle} className="w-6 h-6 border-2 border-gray-400 rounded-md flex justify-center items-center">
                {checked && <View className="w-3 h-3 bg-[#112486] rounded-sm" />}
            </TouchableOpacity>
        );
    };

    return (
        <>
            <View className='w-screen h-screen flex justify-start items-center'>
                <BackComponent
                    onBackClick={() => router.replace("/auth/ProfileTypeScreen")}
                    label="Privacy Policy - The Investor"
                    comment={`Updated on ${privacyPolicyLastUpdated}`}
                />

                <ScrollView className='w-full flex-1 px-6 p-10'>
                    {privacyPolicyData.map((section, index) =>
                        renderSection(section, index)
                    )}
                </ScrollView>

                <View className='w-full h-20 pl-[50px] pr-12 pt-10 flex justify-center items-start flex-row gap-2'>
                    <CustomCheckbox
                        checked={isEnable}
                        onToggle={() => setEnable(!isEnable)}
                    />
                    <Text className='text-gray-600 font-bold'>
                        I have read and agree to the Privacy Policy and Terms of Service.
                    </Text>
                </View>

                {isEnable ? (
                    <View className='w-full p-10'>
                        <TouchableOpacity
                            onPress={() => router.push("/auth/Investor/SignUpScreen")}
                            className='bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl'
                        >
                            <Text className='text-white font-bold text-xl'>Next</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View className='w-full p-10'>
                        <TouchableOpacity
                            className='bg-[#32323327] w-full h-16 flex justify-center items-center rounded-xl'
                            disabled
                        >
                            <Text className='text-gray-500 font-bold text-xl'>Next</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            <StatusBar style="dark" />
        </>
    )
}

export default PrivacyPolicyScreen