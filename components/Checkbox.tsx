import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

interface RememberMeProps {
    value?: boolean
    onValueChange?: (value: boolean) => void
    label?: string
}

const Checkbox: React.FC<RememberMeProps> = ({
    value = false,
    onValueChange,
    label = "Remember Me"
}) => {
    const [checked, setChecked] = useState(value)

    const toggleCheckbox = () => {
        setChecked(prev => {
            const newValue = !prev
            onValueChange?.(newValue)
            return newValue
        })
    }

    return (
        <TouchableOpacity
            className="flex-row items-center"
            onPress={toggleCheckbox}
        >
            <View
                className={`w-4 h-4 border rounded-sm justify-center items-center mr-2 ${checked ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-400'}`}
            >
                {checked && <View className="w-3 h-3$ {checked ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-400'}" />}
            </View>
            <Text className="text-[#00000093] font-semibold">{label}</Text>
        </TouchableOpacity>
    )
}

export default Checkbox
