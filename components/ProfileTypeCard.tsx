import { View, Text, TouchableOpacity, ImageBackground } from 'react-native'
import React, { useState } from 'react'

interface ProfileTypeCardProps {
    onSelectType: (type: 'INVESTOR' | 'PROJECT_OWNER') => void
}

const ProfileTypeCard: React.FC<ProfileTypeCardProps> = ({ onSelectType }) => {
    const [selectedType, setSelectedType] = useState<'INVESTOR' | 'PROJECT_OWNER'>('INVESTOR')

    const handlePress = (type: 'INVESTOR' | 'PROJECT_OWNER') => {
        setSelectedType(type)
        onSelectType(type)
    }

    const Card = ({
        type,
        title,
        lines,
        offset,
    }: {
        type: 'INVESTOR' | 'PROJECT_OWNER'
        title: React.ReactNode
        lines: string[]
        offset?: string
    }) => {
        const isSelected = selectedType === type
        return (
            <TouchableOpacity
                onPress={() => handlePress(type)}
                activeOpacity={0.9}
                className={`w-[45%] h-96 ${offset || ''} rounded-2xl overflow-hidden ${isSelected ? 'bg-blue-600 border-2 border-transparent' : 'bg-white border-2 border-dashed border-gray-300'
                    }`}
            >
                {isSelected ? (
                    <ImageBackground source={require('assets/images/patern.png')} className="flex justify-end items-start w-full h-full bg-cover">
                        <View className="absolute pl-3">
                            <Text className="text-lg font-bold text-start text-white">{title}</Text>
                            <View className="mt-3 pb-5 space-y-1">
                                {lines.map((text, i) => (
                                    <Text key={i} className="text-xs text-start text-blue-100">
                                        {text}
                                    </Text>
                                ))}
                            </View>
                        </View>
                    </ImageBackground>
                ) : (
                    <View className="flex justify-end items-start w-full h-full p-3">
                        <Text className="text-lg font-bold text-start text-gray-800">{title}</Text>
                        <View className="mt-3 pb-5 space-y-1">
                            {lines.map((text, i) => (
                                <Text key={i} className="text-xs text-start text-gray-500">
                                    {text}
                                </Text>
                            ))}
                        </View>
                    </View>
                )}
            </TouchableOpacity>
        )
    }

    return (
        <View className="w-full flex-row justify-around items-center p-5">
            <Card
                type="INVESTOR"
                title="Investor"
                lines={['Invest in projects', 'Portfolio tracking', 'Secure verification']}
            />
            <Card
                type="PROJECT_OWNER"
                title={
                    <>
                        Project <Text className="font-bold text-white">Owner</Text>
                    </>
                }
                lines={['Raise capital', 'Verified showcase', 'Milestone funding']}
                offset="mt-44"
            />
        </View>
    )
}

export default ProfileTypeCard
