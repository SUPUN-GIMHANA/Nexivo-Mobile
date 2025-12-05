import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, Image } from 'react-native'
import React, { useState, useEffect, useMemo } from 'react'
import CurrencyData, { Currency } from 'data/CurrencyData'

interface CurrencyPickerProps {
  label: string
  value?: Currency | null
  onValueChange: (currency: Currency) => void
  placeholder?: string
}

const CurrencyPickerComponent: React.FC<CurrencyPickerProps> = ({
  label,
  value,
  onValueChange,
  placeholder = "Select currency",
}) => {
  const defaultCurrency = useMemo(() => CurrencyData.find(c => c.code === "USD") || null, [])
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(value || defaultCurrency)
  const [modalVisible, setModalVisible] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (value) setSelectedCurrency(value)
  }, [value])

  const filteredData = useMemo(() => {
    return CurrencyData.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.code.toLowerCase().includes(search.toLowerCase()) ||
      item.symbol.includes(search)
    )
  }, [search])

  const handleSelect = (currency: Currency) => {
    setSelectedCurrency(currency)
    onValueChange(currency)
    setModalVisible(false)
  }

  return (
    <View className="w-auto my-2 gap-2">
      {label && <Text className="text-[#00000093] font-semibold mb-1 text-[20px]">{label}</Text>}

      <TouchableOpacity
        className="w-[90] h-[54px] border rounded-lg bg-[#F6F5F5] px-4 border-transparent flex flex-row items-center justify-between"
        onPress={() => setModalVisible(true)}
      >
        <Text className={`text-[16px] ${selectedCurrency ? 'text-black' : 'text-gray-400'}`}>
          {selectedCurrency ? `${selectedCurrency.symbol} - ${selectedCurrency.code}` : placeholder}
        </Text>
        <Image source={require('assets/icons/dropdown.png')} className="w-5 h-5" />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="w-[90%] max-h-[70%] bg-white rounded-2xl p-4">
            <TextInput
              className="w-full h-[48px] rounded-lg bg-[#F6F5F5] px-4 mb-3"
              placeholder="Search currency"
              value={search}
              onChangeText={setSearch}
            />
            <FlatList
              data={filteredData}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="py-4 border-b border-gray-200"
                  onPress={() => handleSelect(item)}
                >
                  <Text className="text-[16px] text-gray-500">
                    {`${item.symbol} - ${item.code} (${item.name})`}
                  </Text>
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

export default CurrencyPickerComponent
