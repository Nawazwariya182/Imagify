import { useOAuth, useUser } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constants/Colors';
// import Colors from '../../constants/Colors';

export default function LoginScreen() {
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' });
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  if (isLoaded && user) {
    return <Redirect href="/(tabs)/home" />;
  }

  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  const onGoogleLogin = async () => {
    setLoading(true);

    try {
      const { createdSessionId, setActive } = await startOAuthFlow();

      if (createdSessionId) {
        await setActive({ session: createdSessionId });
      }
    } catch (err) {
      //console.error('OAuth error:', err);
      Alert.alert(
        'Authentication Error',
        err?.errors?.[0]?.message || 'Failed to authenticate with Google'
      );
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Image source={require('./../../assets/images/login.jpeg')}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute"
        }} />
      <View style={styles.loginContainer}>
        <View style={styles.welcomeLine}>
          <Text style={styles.welcomeText}>Welcome to </Text>
          <MaskedView
            maskElement={
              <Text style={[styles.welcomeText, styles.maskText]}>
                Imagify
              </Text>
            }
          >
            <LinearGradient
              colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.welcomeText, { opacity: 0 }]}>Imagify</Text>
            </LinearGradient>
          </MaskedView>
          <Text style={styles.welcomeText}>!</Text>
        </View>
        <Text style={styles.subtitleText}>
          Create AI Art with just one click using your Google account
        </Text>

        <TouchableOpacity
          onPress={onGoogleLogin}
          style={[styles.googleButtonWrapper, loading && styles.buttonDisabled]}
          disabled={loading}>
          <View style={styles.googleButton}>
            {loading ? (
              <ActivityIndicator color={Colors.PRIMARY} size="small" />
            ) : (
              <>
                <MaskedView
                  style={{ width: 24, height: 24 }}
                  maskElement={
                    <Ionicons name="logo-google" size={24} color="white" />
                  }
                >
                  <LinearGradient
                    colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ width: 24, height: 24 }}
                  />
                </MaskedView>
                <Text style={styles.googleButtonText}>
                  Continue with Google
                </Text>
              </>
            )}
          </View>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By continuing you are accepting our Terms and Conditions
        </Text>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  loginContainer: {
    padding: 25,
    marginTop: "auto",
    backgroundColor: Colors.WHITE,
    height: 350,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 25,
    fontWeight: "normal",
    textAlign: "center",
    color: Colors.PRIMARY,
    marginBottom: 5,
  },
  welcomeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap',
  },
  maskText: {
    fontSize: 25,
    fontWeight: "bolder",
    textAlign: "center",
    color: 'black',
  },
  gradientFill: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  welcomeTextMask: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: 'transparent',
  },
  subtitleText: {
    color: Colors.GRAY,
    textAlign: "center",
    marginTop: 15,
    fontSize: 16,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  googleButtonWrapper: {
    marginTop: 30,
    width: "85%",
    borderRadius: 30,
    backgroundColor: Colors.WHITE,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    gap: 12,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  googleButtonText: {
    color: Colors.PRIMARY,
    fontSize: 18,
    fontWeight: "bold",
  },
  termsText: {
    color: Colors.GRAY,
    alignSelf: "center",
    padding: 30,
    textAlign: "center",
    fontSize: 12,
    lineHeight: 16,
  }
})