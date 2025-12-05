import { View, Text, TouchableOpacity, Platform } from 'react-native'
import React, { useState } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker'

interface DatePickerComponentProps {
    label: string
    value: Date | null
    placeholder?: string
    onValueChange: (value: Date) => void
    minimumDate?: Date
    maximumDate?: Date
}

const DatePickerComponent: React.FC<DatePickerComponentProps> = ({
    label,
    value,
    placeholder = "Select date",
    onValueChange,
    minimumDate,
    maximumDate,
}) => {
    const [showPicker, setShowPicker] = useState(false)
    const [selectedDate, setSelectedDate] = useState<Date | null>(value)
    const [error, setError] = useState("")

    const handleChange = (event: any, date?: Date) => {
        setShowPicker(Platform.OS === 'ios') // keep open for iOS
        if (date) {
            setSelectedDate(date)
            setError("")
            onValueChange(date)
        }
    }

    return (
        <View className="flex-1 my-2 gap-2">
            {label && <Text className="text-[#00000093] font-semibold mb-1 text-[20px]">{label}</Text>}
            <TouchableOpacity
                className={`w-full h-[54px] border rounded-lg bg-[#F6F5F5] px-4 justify-center ${error ? 'border-red-500' : 'border-transparent'
                    }`}
                onPress={() => setShowPicker(true)}
            >
                <Text className={`${selectedDate ? 'text-black' : 'text-gray-400'} text-[16px]`}>
                    {selectedDate ? selectedDate.toDateString() : placeholder}
                </Text>
            </TouchableOpacity>

            {showPicker && (
                <DateTimePicker
                    value={selectedDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={handleChange}
                    minimumDate={minimumDate}
                    maximumDate={maximumDate}
                />
            )}

            {error ? <Text className="text-red-500 text-sm">{error}</Text> : null}
        </View>
    )
}

export default DatePickerComponent
