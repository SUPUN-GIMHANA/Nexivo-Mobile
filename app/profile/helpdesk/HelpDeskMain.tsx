import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight, Clock, Mail, Phone, Search } from 'lucide-react-native';
import BackComponent from 'components/BackComponent';
import { HelpDeskRoute, MenuItem, menuItems } from '../../../data/MenuItems';
import { Link, useRouter } from 'expo-router';
import InputComponent from 'components/InputComponent';

export default function HelpDeskMain() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter menu items based on search query
  const filteredMenuItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return menuItems;
    }

    const query = searchQuery.toLowerCase().trim();
    return menuItems.filter((item: MenuItem) => {
      const titleMatch = item.title.toLowerCase().includes(query);
      const descriptionMatch = item.description.toLowerCase().includes(query);
      return titleMatch || descriptionMatch;
    });
  }, [searchQuery]);

  const handleNavigation = (route: HelpDeskRoute): void => {
    router.push(route);
  };

  const handleBackPress = (): void => {
    router.push('/profile/ProfileScreen');
  };

  function handleSupportTicket(): void {
    router.push('/profile/helpdesk/SupportTicket');
  }

  const clearSearch = (): void => {
    setSearchQuery('');
  };

  return (
    <SafeAreaView className="flex flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView
          className="flex-1 px-3"
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex items-center px-1 py-1">
          <BackComponent onBackClick={handleBackPress} label={''} />
          <Text className="top-[-7.5vh] text-lg font-semibold text-black" style={{ fontSize: 20 }}>
            Help Desk
          </Text>
        </View>

          <View className="flex-1 px-1 pt-2" style={{ position: 'relative', top: -68 }}>
        {/* Search Bar */}
        <View className=" px-4 py-4">
          <View className="relative">
            <InputComponent
              className="w-full rounded-lg bg-white px-4 py-3 pr-12 text-sm text-gray-900"
              label=""
              placeholder="Type your issue"
              validate="TEXT"
              value={searchQuery}
              onValueChange={(val: string) => setSearchQuery(val)}
            />
            <View className="absolute bottom-0 right-4 top-0 justify-center">
              <Search color="#9CA3AF" size={20} />
            </View>
          </View>
        </View>

        {/* Menu Items */}

        <View className="pb-4">
          {filteredMenuItems.length > 0 ? (
            filteredMenuItems.map((item: MenuItem, index: number) => {
              const IconComponent = item.icon;
              return (
                <TouchableOpacity
                  key={`menu-item-${index}`}
                  className="mb-3 flex-row items-center rounded-xl bg-white p-4 shadow-sm"
                  activeOpacity={0.7}
                  onPress={() => handleNavigation(item.route)}>
                  <View
                    className="items-center justify-center rounded-xl p-2.5"
                    style={{
                      width: 48,
                      height: 48,
                      backgroundColor: item.color, // Add this
                    }}>
                    <IconComponent color="#FFFFFF" size={24} strokeWidth={2} />
                  </View>
                  <View className="ml-4 flex-1">
                    <Text className="mb-0.5 text-base font-semibold text-gray-900">
                      {item.title}
                    </Text>
                    <Text className="text-xs text-gray-500">{item.description}</Text>
                  </View>
                  <ChevronRight color="#9CA3AF" size={20} />
                </TouchableOpacity>
              );
            })
          ) : (
            <View className="items-center justify-center rounded-xl bg-white p-8">
              <Search color="#9CA3AF" size={48} />
              <Text className="mt-4 text-base font-semibold text-gray-900">No results found</Text>
              <Text className="mt-2 text-center text-sm text-gray-500">
                Try adjusting your search terms or browse all topics below
              </Text>
              <TouchableOpacity
                className="mt-4 rounded-lg bg-blue-500 px-6 py-2"
                onPress={clearSearch}
                activeOpacity={0.7}>
                <Text className="text-sm font-semibold text-white">Clear Search</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Contact Section */}
          <View className="mt-2 rounded-xl bg-white p-4">
            <Text className="mb-1 text-base font-bold text-gray-900">Need further help?</Text>
            <Text className="mb-4 text-xs text-gray-500">Contact our support team directly</Text>

            <View className="mb-3 flex-row items-center">
              <Phone color="#4B5563" size={16} />
              <Text className="ml-3 text-sm text-gray-700">
                Hotline: <Link href="tel:+94112345678">+94 112 345 678</Link>
              </Text>
            </View>

            <View className="mb-3 flex-row items-center">
              <Mail color="#4B5563" size={16} />
              <Text className="ml-3 text-sm text-gray-700">
                Email: <Link href="mailto:support@thenetwork.lk">support@thenetwork.lk</Link>
              </Text>
            </View>

            <View className="flex-row items-center">
              <Clock color="#4B5563" size={16} />
              <Text className="ml-3 flex-1 text-sm text-gray-700">
                Support Hours: Monday - Friday, 8:00 AM - 6:00 PM
              </Text>
            </View>
          </View>
          <Text>{'\n'}</Text>
          <TouchableOpacity
            className="mb-4 w-full"
            onPress={handleSupportTicket}
            activeOpacity={0.7}>
            <View className="flex w-full flex-row items-center justify-between rounded-xl border border-gray-300 bg-white p-4">
              <View className="flex-1">
                <Text className="mb-1 text-sm font-medium text-gray-600">
                  Submit a Support Ticket
                </Text>
              </View>
              <ChevronRight size={24} color="#9CA3AF" />
            </View>
          </TouchableOpacity>
        </View>
          </View>
      </ScrollView>
    </SafeAreaView>
  );
}
