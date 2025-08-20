import { useUser } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import Colors from "../constants/Colors";

export default function Index() {
  const { user, isLoaded } = useUser();
  const [minLoadingTime, setMinLoadingTime] = useState(true);
  const [authTransitioning, setAuthTransitioning] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingTime(false);
    }, 150);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoaded && user) {
      setAuthTransitioning(true);
      const timer = setTimeout(() => {
        setAuthTransitioning(false);
      }, 100); 
      
      return () => clearTimeout(timer);
    }
  }, [isLoaded, user]);
  
  if (!isLoaded || minLoadingTime || authTransitioning) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.WHITE }}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  if (user) {
    return <Redirect href="/(tabs)/home" />;
  }

  return <Redirect href="/login" />;
}
