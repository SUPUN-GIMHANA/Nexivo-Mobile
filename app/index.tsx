import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { useFonts, Kavoon_400Regular } from '@expo-google-fonts/kavoon';
import { Karla_400Regular, Karla_700Bold } from '@expo-google-fonts/karla';
import '../global.css';

import SplashScreen from 'app/SplashScreen';
import GetStartScreen from 'app/GetStartScreen';

export default function App() {
  const [fontsLoaded] = useFonts({
    Kavoon_400Regular,
    Karla_400Regular,
    Karla_700Bold,
  });

  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (fontsLoaded) {
      timer = setTimeout(() => {
        setAppIsReady(true);
      }, 3000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [fontsLoaded]);

  if (!fontsLoaded || !appIsReady) {
    return (
      <>
        <SplashScreen />
        <StatusBar style="light"/>
      </>
    );
  }

  return (
    <>
      <GetStartScreen />
      <StatusBar style="dark" />
    </>
  );
}
