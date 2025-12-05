import BackComponent from 'components/BackComponent';
import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SettingSwitch } from 'components/SettingSwitch';


export default function ApplicationSettings() {
    const [pushNotifications, setPushNotifications] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [autoUpdate, setAutoUpdate] = useState(false);
    const router = useRouter();

    const handleBackPress = (): void => {
        router.replace('/profile/ProfileScreen');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View className="flex items-center px-1 py-1">
                <BackComponent onBackClick={handleBackPress} label={''} />
                <Text className="text-lg font-semibold text-black top-[-7.5vh]" style={{ fontSize: 20 }}>
                    Application Settings
                </Text>
            </View>

            {/* Settings List */}
            <ScrollView className="flex-1 px-5 pt-1" style={{ position: 'relative', top: -45 }}>
                <View className="px-3 py-1 mb-px">
                    <SettingSwitch
                        label="Push Notifications"
                        value={pushNotifications}
                        onValueChange={setPushNotifications}
                    />
                    <SettingSwitch
                        label="Dark Mode"
                        value={darkMode}
                        onValueChange={setDarkMode}
                    />
                    <SettingSwitch
                        label="Auto Update"
                        value={autoUpdate}
                        onValueChange={setAutoUpdate}
                    />
                </View>
            </ScrollView>

        </SafeAreaView>
    );
}