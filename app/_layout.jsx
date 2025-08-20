import { ClerkLoaded, ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { Stack } from "expo-router";
import { UserDetailContext } from "../context/UserDetailContext";
import { useState } from "react";

export default function RootLayout() {
  const [userDetails, setUserDetails] = useState();
  const publishablekey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
  if (!publishablekey) {
    throw new Error("Missing Publishable key")
  }
  return (
    <ClerkProvider publishableKey={publishablekey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <UserDetailContext.Provider value={{userDetails, setUserDetails}}>
        <Stack options={{ headerShown: false }}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="login/index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ headerShown: false }} />
          <Stack.Screen name="FormInput" options={{ headerShown: true, title: 'AI Generation Input' }} />
          <Stack.Screen name="ViewAiImage" options={{ headerShown: true, title: 'View AI Image' }} />
          <Stack.Screen name="CloudDetails" options={{ headerShown: true, title: 'Cloudinary Setup' }} />
          <Stack.Screen name="HFdetails" options={{ headerShown: true, title: 'Hugging Face Setup' }} />
        </Stack>
        </UserDetailContext.Provider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
