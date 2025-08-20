import { useUser } from '@clerk/clerk-expo'
import Feather from '@expo/vector-icons/Feather'
import { Redirect, Tabs } from 'expo-router'
import { useContext, useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import Colors from '../../constants/Colors'
import GlobalApi from "./../../Services/GlobalApi"
import { UserDetailContext } from "./../../context/UserDetailContext"
export default function TabLayout() {
  const { user, isLoaded } = useUser();
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const { userDetails, setUserDetails } = useContext(UserDetailContext);
  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setIsAuthChecking(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  useEffect(() => {
    if (user) {
      VerifyUser();
    }
  }, [user]);

  const VerifyUser = async () => {
    try {
      const result = await GlobalApi.GetUserInfo(user?.primaryEmailAddress?.emailAddress);

      if (result.data.data.length !== 0) {
        setUserDetails(result.data.data[0]);
        return;
      }

      const userData = {
        userEmail: user?.primaryEmailAddress?.emailAddress,
        userName: user?.fullName,
      }

      const createResult = await GlobalApi.CreateNewUser(userData);
      if (createResult.data.success) {
        setUserDetails(createResult.data.data[0]);
        return;
      }

    } catch (error) {
      //console.error('Error in VerifyUser:', error.response?.data || error.message || error);
    }
  }

  if (!isLoaded || isAuthChecking) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: Colors.PRIMARY }}>
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} /> }} />
      <Tabs.Screen name="collection" options={{ title: "Collection", tabBarIcon: ({ color }) => <Feather name="grid" size={24} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} /> }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
  }
})