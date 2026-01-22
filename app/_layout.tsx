import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    // Add custom fonts here if needed, or remove this if not using them
  });

  useEffect(() => {
    if (loaded || !loaded) {
      // Just proceed for now
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  return <Slot />;
}
