import { View, Text, TextInput, TextInputProps, TouchableOpacity, FlatList, Modal, Image } from 'react-native'
import React, { useCallback, useState, useEffect, useMemo } from 'react'
import CountryCodeData from '../data/CountryCodeData'

interface InputComponentProps extends Omit<TextInputProps, 'onChangeText'> {
    label: string
    placeholder: string
    value: string
    onValueChange: (value: { phone: string; code: string; isValid: boolean }) => void
}

const ContactInputComponent: React.FC<InputComponentProps> = ({
    label,
    placeholder,
    value,
    onValueChange,
    ...props
}) => {
    const [selectedCode, setSelectedCode] = useState('+94')
    const [modalVisible, setModalVisible] = useState(false)
    const [search, setSearch] = useState('')
    const [inputValue, setInputValue] = useState(value)
    const [isValid, setIsValid] = useState(true)

    const phoneRules = useMemo(() => {
        const map: Record<string, { min: number; max: number }> = {}
        CountryCodeData.forEach((item) => {
            map[item.dial_code] = {
                min: item.minLength ?? 5,
                max: item.maxLength ?? 15,
            }
        })
        return map
    }, [])

    const filteredData = CountryCodeData.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.dial_code.includes(search)
    )

    const validatePhone = useCallback((phone: string, code: string): boolean => {
        const clean = phone.replace(/\D/g, '')
        const rule = phoneRules[code]
        if (!rule) return clean.length >= 5
        return clean.length >= rule.min && clean.length <= rule.max
    }, [phoneRules])

    useEffect(() => {
        const valid = validatePhone(inputValue, selectedCode)
        setIsValid(valid)
        onValueChange({ phone: inputValue, code: selectedCode, isValid: valid })
    }, [inputValue, selectedCode])

    const onSelectCountry = (code: string) => {
        setSelectedCode(code)
        setModalVisible(false)
    }

    const handleChange = useCallback((text: string) => {
        setInputValue(text)
    }, [])

    return (
        <View className="w-full my-2 gap-2">
            {label && <Text className="text-[#00000093] font-semibold mb-1 text-[20px]">{label}</Text>}
            <View className="w-full relative flex flex-row gap-2">
                <TouchableOpacity
                    className="w-[90px] h-[54px] border rounded-lg bg-[#F6F5F5] px-4 justify-center border-transparent flex flex-row gap-4 items-center"
                    onPress={() => setModalVisible(true)}
                >
                    <Text className="text-[16px] font-semibold text-gray-500">{selectedCode}</Text>
                    <Image source={require('assets/icons/dropdown.png')} className='w-5 h-5' />
                </TouchableOpacity>
                <TextInput
                    className={`flex-1 h-[54px] border rounded-lg bg-[#F6F5F5] px-4 py-3 pr-12 border-transparent ${!isValid ? 'text-red-500' : 'text-black'}`}
                    placeholder={placeholder}
                    value={inputValue}
                    onChangeText={handleChange}
                    keyboardType="phone-pad"
                    {...props}
                />
            </View>

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View className="flex-1 bg-black/50 justify-center items-center">
                    <View className="w-[90%] max-h-[70%] bg-white rounded-2xl p-4">
                        <TextInput
                            className="w-full h-[48px] rounded-lg bg-[#F6F5F5] px-4 mb-3"
                            placeholder="Search country"
                            value={search}
                            onChangeText={setSearch}
                        />
                        <FlatList
                            data={filteredData}
                            keyExtractor={(item, index) => `${item.code}-${item.dial_code}-${index}`}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    className="py-4 border-b border-gray-200"
                                    onPress={() => onSelectCountry(item.dial_code)}
                                >
                                    <Text className="text-[16px] text-gray-500">{item.name} ({item.dial_code})</Text>
                                </TouchableOpacity>
                            )}
                        />
                        <TouchableOpacity
                            className="w-full mt-3 h-[48px] bg-gray-200 rounded-lg justify-center items-center"
                            onPress={() => setModalVisible(false)}
                        >
                            <Text className="text-[16px] font-semibold">Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default ContactInputComponent
