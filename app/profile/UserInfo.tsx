import {
 Alert,
 Image,
 KeyboardAvoidingView,
 Platform,
 ScrollView,
 Text,
 TouchableOpacity,
 View,
 StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import BackComponent from 'components/BackComponent';
import { useRouter } from 'expo-router';
import InputComponent from 'components/InputComponent';
import ContactInputComponent from 'components/ContactInputComponent';
import DatePickerComponent from 'components/DatePickerComponent';
import { ChevronRight, Pencil, Calendar } from 'lucide-react-native';
import ImagePickerBottomSheet from 'components/ImagePickerBottomSheet';
import SuccessModal from 'components/SuccessModal';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';


const UserInfoScreen = () => {
 const router = useRouter();

 // State for all inputs
 const [fullName, setFullName] = useState('');
 const [email, setEmail] = useState('');
 const [phone, setPhone] = useState('');
 const [phoneCode, setPhoneCode] = useState('+94');
 const [address, setAddress] = useState('');
 const [dob, setDob] = useState<Date | null>(null);
 const [joinedDate] = useState('04 Oct 2024');
 const [profileImage, setProfileImage] = useState<string>(
   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
 );
 const [showSuccessModal, setShowSuccessModal] = useState(false);


 const handleDateChange = (date: Date) => {
   setDob(date);
 };


 const handleSaveChanges = () => {
   // Handle save logic here
   // Show success modal
   setShowSuccessModal(true);
 };


 const handleModalClose = () => {
   setShowSuccessModal(false);
   // Optionally navigate back or refresh
   router.back();
 };


 const handleCancel = () => {
   router.back();
 };


 const handleChangePassword = () => {
   router.replace('/profile/ChangePasswordScreen');
 };


 const requestPermissions = async () => {
   const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
   const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();


   return { cameraStatus, mediaStatus };
 };


 const pickImageFromGallery = async () => {
   try {
     const { mediaStatus } = await requestPermissions();


     if (mediaStatus !== 'granted') {
       Alert.alert(
         'Permission Required',
         'Please grant access to your photo library to select an image.',
         [{ text: 'OK' }]
       );
       return;
     }


     const result = await ImagePicker.launchImageLibraryAsync({
       mediaTypes: ImagePicker.MediaTypeOptions.Images,
       allowsEditing: true,
       aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  } catch (error) {
    console.error('Error picking image:', error);
    Alert.alert('Error', 'Failed to pick image. Please try again.');
  }
};


 const takePhoto = async () => {
   try {
     const { cameraStatus } = await requestPermissions();


     if (cameraStatus !== 'granted') {
       Alert.alert('Permission Required', 'Please grant camera access to take a photo.', [
         { text: 'OK' },
       ]);
       return;
     }


     const result = await ImagePicker.launchCameraAsync({
       allowsEditing: true,
       aspect: [1, 1],
       quality: 0.8,
     });


     if (!result.canceled && result.assets[0]) {
       setProfileImage(result.assets[0].uri);
     }
   } catch (error) {
     console.error('Error taking photo:', error);
     Alert.alert('Error', 'Failed to take photo. Please try again.');
   }
 };


 const [showImagePicker, setShowImagePicker] = useState(false);


 const handleEditPhoto = () => {
   setShowImagePicker(true);
 };


 const handleImageOption = async (option: 'gallery' | 'camera') => {
   setShowImagePicker(false);
   if (option === 'gallery') {
     await pickImageFromGallery();
   } else {
     await takePhoto();
   }
 };


 return (
    <>
     <KeyboardAvoidingView
       className="flex-1 bg-[#f9fafb]"
       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
       keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
       <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
         <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
         <ScrollView
           className="flex-1"
           showsVerticalScrollIndicator={false}
           contentContainerStyle={{ paddingBottom: 100 }}>
         {/* Header Section */}
         <View className="relative w-[100%] items-center" style={{ marginTop: -10 }}>
           <View className="w-full h-12 px-4">
             <View className="w-full h-full flex-row items-center justify-center">
               <View style={{ position: 'absolute', left: 12, top: 0, bottom: 0, justifyContent: 'center' }}>
                 <BackComponent onBackClick={() => router.replace('/profile/ProfileScreen')} label="" />
               </View>
               <Text className="text-xl font-semibold text-gray-800">User Info</Text>
             </View>
           </View>

           {/* Avatar */}
           <View className="flex w-full items-center justify-center ">
             <View className="h-32 w-32">
               <View className="h-32 w-32 overflow-hidden rounded-full bg-[#FAFAFA]">
                 <Image
                   source={{ uri: profileImage }}
                   className="h-full w-full"
                   resizeMode="cover"
                 />
               </View>
               <TouchableOpacity
                 className="absolute bottom-[-2vh] left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#112486]"
                 style={{ transform: [{ translateX: -17 }] }}
                 onPress={handleEditPhoto}>
                 <Pencil size={20} color="white" />
               </TouchableOpacity>
             </View>
           </View>
         </View>


         {/* Form Section */}
         <View className="w-full items-center px-6 py-2" style={{ marginTop: -12 }}>
           <InputComponent
             label="Full Name"
             placeholder="Enter your Full Name"
             validate="TEXT"
             value={fullName}
             onValueChange={(val: string) => setFullName(val)}
           />
           <InputComponent
             label="Email"
             placeholder="Enter your email here"
             validate="EMAIL"
             value={email}
             onValueChange={(val: string) => setEmail(val)}
           />
           <ContactInputComponent
             label="Mobile"
             placeholder="Enter your phone number"
             value={phone}
             onValueChange={({ phone, code }) => {
               setPhone(phone);
               setPhoneCode(code);
             }}
           />
           <InputComponent
             label="Address"
             placeholder="Enter your address"
             validate="TEXT"
             value={address}
             onValueChange={(val: string) => setAddress(val)}
           />
          <View className="w-full flex-row items-center">
            <View className="flex-1">
              <DatePickerComponent
                label="Date of Birth"
                value={dob}
                placeholder="Select your date of birth"
                minimumDate={new Date(1900, 0, 1)}
                maximumDate={new Date()}
                onValueChange={handleDateChange}
              />
            </View>
          </View>


           {/* Password - Clickable Item */}
           <TouchableOpacity
             className="mb-4 w-full"
             onPress={handleChangePassword}
             activeOpacity={0.7}>
             <Text className="text-xl font-semibold text-gray-500">Password</Text>
             <View className="flex w-full flex-row items-center justify-between rounded-xl border border-gray-300 bg-white p-4">
               <View className="flex-1">
                 <Text className="mb-1 text-sm font-medium text-gray-600">Change Password</Text>
               </View>
               <ChevronRight size={24} color="#9CA3AF" />
             </View>
           </TouchableOpacity>


           {/* Joined Date - Read Only */}
           <View className="mb-4 w-full">
             <View className="flex w-full flex-row items-center justify-between">
               <Text className="mb-2 text-lg font-medium text-gray-600">Joined Date</Text>
               <Text className="mb-2 text-lg font-medium text-gray-800">{joinedDate}</Text>
             </View>
           </View>


           {/* Action Buttons */}
          <View className="flex w-full flex-row items-center justify-between gap-4 pb-10 pt-6">
            <TouchableOpacity
              className="flex h-14 flex-1 items-center justify-center rounded-xl border-2 border-gray-300 bg-white"
              onPress={handleCancel}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Cancel changes"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text className="text-lg font-semibold text-gray-700">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex h-14 flex-[2] justify-center overflow-hidden rounded-xl shadow-lg shadow-[#112486]/30"
              onPress={handleSaveChanges}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Save changes"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <LinearGradient
                colors={['#112486', '#4B60CE']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 12 }}
                className={'py-0'}>
                <Text className="text-lg font-semibold text-white">Save Changes</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
         </View>
         </ScrollView>
       </SafeAreaView>
     </KeyboardAvoidingView>


     {/* Image Picker Bottom Sheet */}
     <ImagePickerBottomSheet
       visible={showImagePicker}
       onClose={() => setShowImagePicker(false)}
       onSelectGallery={() => handleImageOption('gallery')}
       onSelectCamera={() => handleImageOption('camera')}
     />


     {/* Success Modal */}
     <SuccessModal
       visible={showSuccessModal}
       message="Your information has been saved"
       onClose={handleModalClose}
     />
   </>
 );
};

export default UserInfoScreen;