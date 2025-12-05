import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'

interface BackComponentProps {
  onBackClick: () => void
  label: string
  comment?: string
}

const BackComponent: React.FC<BackComponentProps> = ({
  onBackClick,
  label,
  comment
}) => {
  return (
    <View className="w-full pt-20">
      <TouchableOpacity
        onPress={onBackClick}
        className="w-full flex flex-row justify-start items-center pl-10"
      >
        <Image source={require('assets/icons/back.png')} className="w-5 h-5" />
        <Text className="text-2xl text-gray-500 font-bold p-5">{label}</Text>
      </TouchableOpacity>
      <Text className="w-full pl-10 pr-10 text-[15px] font-semibold text-gray-500">
        {comment}
      </Text>
    </View>
  )
}

export default BackComponent
