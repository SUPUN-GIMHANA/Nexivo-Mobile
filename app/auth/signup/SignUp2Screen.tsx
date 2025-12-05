import React, { useState, useCallback } from 'react'
import {
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    View,
    Text,
    Image
} from 'react-native'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import BackComponent from 'components/BackComponent'
import DropdownComponent from 'components/DropdownComponent'
import InputComponent from 'components/InputComponent'
import ImageUploadComponent from 'components/ImageUploadComponent'
import DocumentUploadComponent from 'components/DocumentUploadComponent'

import {
    INVESTMENT_RANGES,
    ERROR_MESSAGES,
    FILE_SIZE_TEXT
} from 'data/InvestmentRangeData'

interface SignUpFormData {
    investmentRange: string
    nationalId: string
    idImageFront: any
    idImageBack: any
    addressProof: any
    selfie: any
}

const INITIAL_FORM_STATE: SignUpFormData = {
    investmentRange: '',
    nationalId: '',
    idImageFront: null,
    idImageBack: null,
    addressProof: null,
    selfie: null,
}

function SignUp2Screen() {
    const [formData, setFormData] = useState<SignUpFormData>(INITIAL_FORM_STATE)
    const [error, setError] = useState<string>('')
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const updateFormField = useCallback((field: keyof SignUpFormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        if (error) setError('')
    }, [error])

    const validateForm = useCallback((): boolean => {
        const { investmentRange, nationalId, idImageFront, idImageBack, addressProof, selfie } = formData

        if (!investmentRange || !nationalId || !idImageFront || !idImageBack || !addressProof || !selfie) {
            setError(ERROR_MESSAGES.MISSING_FIELDS)
            return false
        }

        if (!nationalId.trim() || nationalId.trim().length < 5) {
            setError("National ID/Passport must be at least 5 characters")
            return false
        }

        return true
    }, [formData])

    const handleSignUp = useCallback(async () => {
        if (!validateForm()) return

        setIsSubmitting(true)
        try {
            // API call logic here
            console.log('Sign up data:', formData)

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            // Navigate to next screen on success
            // router.push('/auth/VerificationScreen')
        } catch (err) {
            setError('An error occurred. Please try again.')
            console.error('Sign up error:', err)
        } finally {
            setIsSubmitting(false)
        }
    }, [formData, validateForm])

    const handleBack: () => void = () => {
        router.replace("/auth/signup/SignUpScreen")
    }

    const renderIdImagePreview = (image: any, fileName: string) => {
        if (!image) return null
        
        return (
            <View className='flex flex-col items-center gap-1'>
                <Text className='text-xs text-gray-400'>{fileName}</Text>
                <Image
                    source={{ uri: image.uri }}
                    className='w-16 h-16 rounded-lg'
                    resizeMode='cover'
                />
            </View>
        )
    }

    const renderDocumentPreview = (doc: any, fileName: string) => {
        if (!doc) return null
        
        return (
            <View className='flex flex-col items-center gap-1'>
                <Text className='text-xs text-gray-400'>{fileName}</Text>
                <View className='flex items-center justify-center w-16 h-16 bg-gray-200 rounded-lg'>
                    <Text className='text-2xl'>📄</Text>
                </View>
            </View>
        )
    }

    return (
        <View className="flex-1">
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <View className='flex items-center justify-start w-screen h-full'>
                    {/* Header Section */}
                    <ImageBackground
                        source={require('assets/images/patern.png')}
                        className='relative flex items-center justify-center w-full h-[270px]'
                    >
                        <View className="absolute w-full h-full bg-white/70" />

                        <View className='absolute top-0 w-full'>
                            <BackComponent
                                onBackClick={handleBack}
                                label=""
                            />
                        </View>

                        <View className='flex items-center justify-center w-full'>
                            <Text className='text-[40px] font-bold text-[#112486] pt-14'>
                                Create Account
                            </Text>
                            <Text className='text-xl italic text-gray-500'>
                                Create Investor Account
                            </Text>
                        </View>
                    </ImageBackground>

                    {/* Form Section */}
                    <ScrollView
                        className='w-full'
                        contentContainerStyle={{ padding: 40, paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Investment Range Dropdown */}
                        <DropdownComponent
                            label="Investment Range"
                            placeholder="$ 0 - $ 1,000,000"
                            value={formData.investmentRange}
                            options={INVESTMENT_RANGES}
                            onValueChange={(val) => updateFormField('investmentRange', val)}
                        />

                        {/* National ID/Passport Number */}
                        <InputComponent
                            label="National ID / Passport Number"
                            placeholder="Enter your national Id or passport number"
                            validate="TEXT"
                            value={formData.nationalId}
                            onValueChange={(val) => updateFormField('nationalId', val)}
                        />

                        {/* ID Image Upload - Front and Back */}
                        <View className='w-full mt-4 mb-4'>
                            <View className='flex flex-row items-start justify-between w-full mb-3'>
                                <Text className='text-base font-medium text-gray-700'>
                                    National ID / Passport Number Image
                                </Text><Text> {'\n'} </Text><Text> {'\n'} </Text>
                                <Text> {'\n'} </Text>
                                <Text className='text-xs text-gray-400'>{FILE_SIZE_TEXT}</Text>
                                <Text> {'\n'} </Text>
                            </View>
                            
                            <View className='flex flex-row items-start justify-between w-full'>
                                {/* Left Side - Radio Buttons */}
                                <View className='flex flex-col gap-4'>
                                    <View className='flex flex-row items-center gap-2'>
                                        <View className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                            formData.idImageFront ? 'border-[#112486]' : 'border-gray-300'
                                        }`}>
                                            {formData.idImageFront && (
                                                <View className='w-3 h-3 rounded-full bg-[#112486]' />
                                            )}
                                        </View>
                                        <Text className='text-sm font-medium text-gray-600'>Front</Text>
                                    </View>
                                    
                                    <View className='flex flex-row items-center gap-2'>
                                        <View className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                            formData.idImageBack ? 'border-[#112486]' : 'border-gray-300'
                                        }`}>
                                            {formData.idImageBack && (
                                                <View className='w-3 h-3 rounded-full bg-[#112486]' />
                                            )}
                                        </View>
                                        <Text className='text-sm font-medium text-gray-600'>Back</Text>
                                    </View>
                                </View>

                                {/* Right Side - Preview or Upload Button */}
                                <View className='flex flex-col items-end gap-2'>
                                    {(formData.idImageFront || formData.idImageBack) ? (
                                        <>
                                            {formData.idImageFront && renderIdImagePreview(formData.idImageFront, formData.idImageFront.fileName || 'IMG_125608.jpg')}
                                            {formData.idImageBack && renderIdImagePreview(formData.idImageBack, formData.idImageBack.fileName || 'IMG_125609.jpg')}
                                            <TouchableOpacity
                                                className='px-6 py-2 mt-2 bg-gray-100 border border-gray-300 rounded-lg'
                                                onPress={() => {
                                                    if (formData.idImageFront && formData.idImageBack) {
                                                        updateFormField('idImageFront', null)
                                                        updateFormField('idImageBack', null)
                                                    }
                                                }}
                                            >
                                                <Text className='text-sm text-gray-600'>Change Image</Text>
                                            </TouchableOpacity>
                                        </>
                                    ) : (
                                        <ImageUploadComponent
                                            maxSize=""
                                            value={null}
                                            onValueChange={(image) => {
                                                if (!formData.idImageFront) {
                                                    updateFormField('idImageFront', image)
                                                } else if (!formData.idImageBack) {
                                                    updateFormField('idImageBack', image)
                                                }
                                            }}
                                            buttonText="Upload Image"
                                            variant="compact"
                                        />
                                    )}
                                </View>
                            </View>
                        </View>

                        {/* Address Proof */}
                        <View className='w-full mt-4 mb-4'>
                            <View className='flex flex-row items-start justify-between w-full mb-2'>
                                <View>
                                    <Text className='text-base font-medium text-gray-700'>Address Proof</Text>
                                    <Text className='text-xs text-gray-500'>
                                        (Utility bill / Bank Statement not older than 3 months)
                                    </Text>
                                </View>
                                <Text className='text-xs text-gray-400'>{FILE_SIZE_TEXT}</Text>
                            </View>
                            
                            {formData.addressProof ? (
                                <View className='flex flex-row items-center justify-between w-full'>
                                    {renderDocumentPreview(formData.addressProof, formData.addressProof.name || 'Doc_125608.pdf')}
                                    <TouchableOpacity
                                        className='px-6 py-3 bg-gray-100 border border-gray-300 rounded-lg'
                                        onPress={() => updateFormField('addressProof', null)}
                                    >
                                        <Text className='text-sm text-gray-600'>Change PDF</Text>
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <DocumentUploadComponent
                                    label=""
                                    subtitle=""
                                    maxSize=""
                                    value={null}
                                    onValueChange={(doc) => updateFormField('addressProof', doc)}
                                    buttonText="Upload PDF"
                                />
                            )}
                        </View>

                        {/* Selfie Upload */}
                        <View className='w-full mt-4 mb-4'>
                            <View className='flex flex-row items-start justify-between w-full mb-2'>
                                <Text className='text-base font-medium text-gray-700'>Selfie</Text>
                                <Text className='text-xs text-gray-400'>{FILE_SIZE_TEXT}</Text>
                            </View>
                            
                            {formData.selfie ? (
                                <View className='flex flex-row items-center justify-between w-full'>
                                    {renderIdImagePreview(formData.selfie, formData.selfie.fileName || 'IMG_125608.jpg')}
                                    <TouchableOpacity
                                        className='px-6 py-3 bg-gray-100 border border-gray-300 rounded-lg'
                                        onPress={() => updateFormField('selfie', null)}
                                    >
                                        <Text className='text-sm text-gray-600'>Change Image</Text>
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <ImageUploadComponent
                                    label=""
                                    maxSize=""
                                    value={null}
                                    onValueChange={(image) => updateFormField('selfie', image)}
                                    buttonText="Upload Image"
                                />
                            )}
                        </View>

                        {/* Error Message */}
                        {error && (
                            <View className='w-full mt-4'>
                                <Text className='text-sm text-left text-red-500'>
                                    {error}
                                </Text>
                            </View>
                        )}

                        {/* Sign Up Button */}
                        <View className='w-full pt-10'>
                            <TouchableOpacity
                                className={`bg-[#112486] w-full h-16 flex justify-center items-center rounded-xl ${
                                    isSubmitting ? 'opacity-50' : ''
                                }`}
                                onPress={handleSignUp}
                                disabled={isSubmitting}
                            >
                                <Text className='text-xl font-bold text-white'>
                                    {isSubmitting ? 'Signing Up...' : 'Sign Up as a Investor'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
            <StatusBar style="dark" />
        </View>
    )
}

export default SignUp2Screen