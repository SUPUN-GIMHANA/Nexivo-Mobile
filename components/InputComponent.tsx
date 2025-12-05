import { View, Text, TextInput, TextInputProps, TouchableOpacity, Image } from 'react-native'
import React, { useState, useEffect, useCallback } from 'react'

interface InputComponentProps extends Omit<TextInputProps, 'onChangeText'> {
    label: string
    placeholder: string
    validate?: "EMAIL" | "PASSWORD" | "TEXT" | "NUMBER"
    value: string
    onValueChange: (value: string, type: string) => void
    showIcon?: any
    hideIcon?: any
}

const InputComponent: React.FC<InputComponentProps> = ({
    label,
    placeholder,
    validate = "TEXT",
    value,
    onValueChange,
    showIcon,
    hideIcon,
    ...props
}) => {
    const [inputValue, setInputValue] = useState(value)
    const [error, setError] = useState("")
    const [secure, setSecure] = useState(validate === "PASSWORD")

    const validateInput = useCallback((text: string) => {
        let errorMsg = ""
        switch (validate) {
            case "EMAIL":
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) errorMsg = "Invalid email address"
                break
            case "PASSWORD":
                if (!/^(?=.*[A-Z])(?=.*\d).{6,}$/.test(text))
                    errorMsg = "Password must be 6+ chars, include uppercase and number"
                break
            case "NUMBER":
                if (!/^\d+$/.test(text)) errorMsg = "Only numbers allowed"
                break
            case "TEXT":
            default:
                if (!text.trim()) errorMsg = "This field cannot be empty"
                break
        }
        setError(errorMsg)
        return !errorMsg
    }, [validate])

    const handleChange = useCallback(
        (text: string) => {
            setInputValue(text)
            validateInput(text)
            onValueChange?.(text, validate)
        },
        [onValueChange, validate, validateInput]
    )

    useEffect(() => {
        setInputValue(value)
    }, [value])

    return (
        <View className="w-full my-2 gap-2">
            {label && <Text className="text-[#00000093] font-semibold mb-1 text-[20px]">{label}</Text>}
            <View className="w-full relative">
                <TextInput
                    className={`w-full h-[54px] border rounded-lg bg-[#F6F5F5] px-4 py-3 pr-12 border-transparent`}
                    placeholder={placeholder}
                    value={inputValue}
                    onChangeText={handleChange}
                    keyboardType={validate === "NUMBER" ? "numeric" : "default"}
                    secureTextEntry={secure}
                    autoCapitalize="none"
                    {...props}
                />
                {validate === "PASSWORD" && (
                    <TouchableOpacity
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                        onPress={() => setSecure(prev => !prev)}
                    >
                        <Image
                            source={secure ? (hideIcon ? hideIcon : require("assets/icons/hideIcon.png")) : (showIcon ? showIcon : require("assets/icons/showIcon.png"))}
                            className="w-6 h-6"
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                )}
            </View>
            {error ? <Text className="text-red-500 text-sm">{error}</Text> : null}
        </View>
    )
}

export default InputComponent
