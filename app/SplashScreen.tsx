import { Image, Text, View } from 'react-native';
import React from 'react'

const SplashScreen = () => {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <View className="flex-1 items-center justify-center mt-16 gap-5">
                <Image
                    source={require('assets/images/n-logo.png')}
                    className="w-56 h-56 -mb-14"
                    resizeMode="contain"
                />
                <Text className="text-[46px] text-[#112486] font-Karla">
                    Nexivo
                </Text>
                <Image
                    source={require('assets/icons/loading.gif')}
                    className="w-20 h-20 mt-32"
                    resizeMode="contain"
                />
            </View>
            <Text>Powered by <Text className='font-bold text-[#112486]'>Nexivo Group</Text></Text>
        </View>
    )
}

export default SplashScreen
