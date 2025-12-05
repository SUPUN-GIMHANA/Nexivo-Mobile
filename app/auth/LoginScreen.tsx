import { 
    View, 
    Text, 
    ImageBackground, 
    KeyboardAvoidingView, 
    Platform, 
    TouchableOpacity,
    ScrollView,
    Dimensions,
    StyleSheet,
    SafeAreaView,
} from 'react-native'
import React, { useState, useCallback } from 'react'
import { StatusBar } from 'expo-status-bar'
import InputComponent from 'components/InputComponent'
import Checkbox from 'components/Checkbox'
import { useRouter } from 'expo-router'

const LoginScreen = () => {
    const router = useRouter()

    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [error, setError] = useState<string>('')
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const onclickRegister = () => {
        router.replace("/auth/ProfileTypeScreen")
    }

    const validateForm = useCallback((): boolean => {
        setError('')
        const emailTrim = email.trim()
        const passwordTrim = password

        if (!emailTrim || !passwordTrim) {
            setError('Email and password are required')
            return false
        }

        // simple email regex
        const emailRegex = /^\S+@\S+\.\S+$/
        if (!emailRegex.test(emailTrim)) {
            setError('Please enter a valid email address')
            return false
        }

        if (passwordTrim.length < 5) {
            setError('Password must be at least 5 characters')
            return false
        }

        return true
    }, [email, password])

    const isFormValid = (() => {
        const emailTrim = email.trim()
        const emailRegex = /^\S+@\S+\.\S+$/
        return !!emailTrim && emailRegex.test(emailTrim) && password.length >= 5
    })()

const onclickSignIn = async () => {
  if (!validateForm()) return;

  const users: Record<string, { password: string; route: string }> = {
        'abc@gmail.com': { password: '12345', route: '/homepage/InvestmentApp' },
        'axio@gmail.com': { password: '56789', route: '/owner/OwnerHomepage/OwnerHomepage' },
        'axit@gmail.com': { password: '56789', route: '/owner/OwnerHomepage/OwnerHomepage' },
  };

  const emailTrim = email.trim();
  const user = users[emailTrim];

  if (!user || user.password !== password) {
    setError('Invalid email or password');
    return;
  }

  setIsSubmitting(true);
  try {
    await new Promise((res) => setTimeout(res, 600));
    router.push(user.route as any);

  } catch (err) {
    setError('An error occurred during sign in');
  } finally {
    setIsSubmitting(false);
  }
};


    const onClickForgetPassword = () => {
        router.replace('/auth/forgotpassword/ForgotPasswordEmail')
    }

    const { height: windowHeight } = Dimensions.get('window')
    // Use proportional ratios to position header and form similar to the mock
    const headerHeight = Math.max(160, Math.min(380, Math.round(windowHeight * 0.42)))
    const headerPaddingTop = Math.round(headerHeight * 0.14) // position title ~14% down from header top
    // offset to push form down; responsive to screen height (e.g., 6% of screen)
    const formOffset = Math.round(windowHeight * 0.06)

    return (
        <>
            <SafeAreaView style={styles.safeArea}>
  <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={{ flex: 1 }}
  >
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.inner}>
        {/* ---- HEADER ---- */}
        <ImageBackground
          source={require('assets/images/patern.png')}
          style={[
            styles.header,
            {
              height: headerHeight,
              paddingTop: headerPaddingTop,
              justifyContent: 'flex-start',
              alignItems: 'center',
            },
          ]}
          resizeMode="cover"
        >
          <View style={styles.headerOverlay} />
          <Text style={styles.nexivoText}>NEXIVO</Text>
          <Text style={styles.accessText}>Access account</Text>
        </ImageBackground>

        {/* ---- FORM ---- */}
        <View
          className="items-center w-full h-full p-6"
          style={[styles.content, { marginTop: formOffset }]}
        >
          <InputComponent
            label="Email"
            placeholder="Enter your email here"
            validate="EMAIL"
            value={email}
            onValueChange={(val: string) => setEmail(val)}
          />

          <InputComponent
            label="Password"
            placeholder="Enter your password"
            validate="PASSWORD"
            value={password}
            onValueChange={(val: string) => setPassword(val)}
          />

          {error ? (
            <View className="w-full mt-4">
              <Text className="text-sm text-left text-red-500">{error}</Text>
            </View>
          ) : null}

          <View className="flex flex-row items-center justify-between w-full pt-3">
            <Checkbox />
            <TouchableOpacity onPress={onClickForgetPassword}>
              <Text className="text-[#00000093] font-semibold">
                Forget Password?
              </Text>
            </TouchableOpacity>
          </View>

                    <View className="w-full pt-6">
            <TouchableOpacity
              className="flex items-center justify-center w-full rounded-xl"
              style={[
                styles.primaryButton,
                {
                  // 1. While submitting → darkest blue
                  backgroundColor: isSubmitting
                    ? "#0b1446"

                    // 2. Eligible to sign in → bright blue
                    : isFormValid
                    ? "#112486"

                    // 3. User typing / not valid yet → dim color
                    : "#4a5aa8",
                },
              ]}
              onPress={onclickSignIn}
              disabled={!isFormValid || isSubmitting}
            >
              <Text style={styles.buttonText}>
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Text>
            </TouchableOpacity>
          </View>


          <View className="flex flex-row items-center justify-center w-full pt-10">
            <Text className="text-lg font-bold text-gray-500">
              Don’t have an account?
            </Text>
            <TouchableOpacity onPress={onclickRegister}>
              <Text className="text-lg font-bold text-[#112486]"> Register</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>

  <StatusBar style="dark" />
</SafeAreaView>

            <StatusBar style="dark" />
        </>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#ffffff' },
    container: { flex: 1 },
    inner: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
    header: { width: '100%', maxHeight: 320 },
    // headerContent removed: we use proportional paddingTop inline to position title
    headerOverlay: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(255,255,255,0.7)' },
    nexivoText: {
        // use the expo-google-fonts loaded font name
        fontFamily: 'Karla_400Regular',
        fontWeight: '400' as any,
        fontSize: 42,
        lineHeight: 42,
        letterSpacing: 6.3,
        color: '#112486',
        textAlign: 'center' as const,
        marginTop: 100,
        textTransform: 'uppercase' as const,
    },
    accessText: { fontSize: 16, color: '#35353691', fontStyle: 'italic' },
    content: { width: '100%', alignItems: 'center' },
    primaryButton: { height: 56, borderRadius: 12, width: '100%' },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' as any },
})