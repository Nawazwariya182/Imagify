import { useUser } from '@clerk/clerk-expo'
import { router } from 'expo-router'
import * as SecureStore from 'expo-secure-store'
import { useContext, useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import SignOutButton from '../../components/SignOutButton'
import Colors from '../../constants/Colors'
import { UserDetailContext } from '../../context/UserDetailContext'

export default function Profile() {
  const { user, isLoaded } = useUser()
  const { userDetails, setUserDetails } = useContext(UserDetailContext);
  const [hfKey, setHfKey] = useState('');
  const [cloudName, setCloudName] = useState('');
  const [cloudKey, setCloudKey] = useState('');
  const [cloudSecret, setCloudSecret] = useState('');

  useEffect(() => {
    const loadCredentials = async () => {
      try {
        const [hfStored, cName, cKey, cSecret] = await Promise.all([
          SecureStore.getItemAsync('hfApiKey'),
          SecureStore.getItemAsync('cloudName'),
          SecureStore.getItemAsync('cloudApiKey'),
          SecureStore.getItemAsync('cloudApiSecret'),
        ]);

        if (hfStored || cName || cKey || cSecret) {
          setHfKey(hfStored || '');
          setCloudName(cName || '');
          setCloudKey(cKey || '');
          setCloudSecret(cSecret || '');
          return;
        }

        if (userDetails) {
          setHfKey(userDetails?.hfApiKey || '');
          setCloudName(userDetails?.cloudName || '');
          setCloudKey(userDetails?.cloudApiKey || '');
          setCloudSecret(userDetails?.cloudApiSecret || '');
        }
      } catch (err) {
        //console.error('Failed to load credentials from SecureStore', err);
      }
    };

    loadCredentials();
  }, [userDetails]);

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    )
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No user data available</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.profileCard}>
        {user.imageUrl && (
          <Image
            source={{ uri: user.imageUrl }}
            style={styles.profileImage}
          />
        )}

        <Text style={styles.name}>
          {user.fullName || user.firstName || 'User'}
        </Text>

        <Text style={styles.email}>{user.primaryEmailAddress?.emailAddress || 'No email'}</Text>
        <View style={styles.signOutContainer}>
          <SignOutButton />
        </View>

        <View style={{ width: '100%', marginTop: 10 }}>
          <Text style={{ fontWeight: '700' }}>HuggingFace API Key</Text>
          <TextInput value={hfKey} onChangeText={setHfKey} placeholder="hf_xxx" style={styles.input} />
          <TouchableOpacity onPress={() => { router.push('/HFdetails') }}>
            <Text style={{ color: Colors.BLUE, marginTop: 5 }}>Help?</Text>
          </TouchableOpacity>

          <Text style={{ fontWeight: '700', marginTop: 10 }}>Cloudinary Cloud Name</Text>
          <TextInput value={cloudName} onChangeText={setCloudName} placeholder="your-cloud-name" style={styles.input} />

          <Text style={{ fontWeight: '700', marginTop: 10 }}>Cloudinary API Key</Text>
          <TextInput value={cloudKey} onChangeText={setCloudKey} placeholder="api key" style={styles.input} />

          <Text style={{ fontWeight: '700', marginTop: 10 }}>Cloudinary API Secret</Text>
          <TextInput value={cloudSecret} onChangeText={setCloudSecret} placeholder="api secret" style={styles.input} secureTextEntry={true} />
          <TouchableOpacity onPress={() => { router.push('/CloudDetails') }}>
            <Text style={{ color: Colors.BLUE, marginTop: 5 }}>Help?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: Colors.PRIMARY,
              marginTop: 15,
              padding: 15,
              borderRadius: 25,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={async () => {
              try {
                const tasks = [];
                if (hfKey && hfKey.length > 0) {
                  tasks.push(SecureStore.setItemAsync('hfApiKey', hfKey));
                } else {
                  tasks.push(SecureStore.deleteItemAsync('hfApiKey'));
                }

                if (cloudName && cloudName.length > 0) {
                  tasks.push(SecureStore.setItemAsync('cloudName', cloudName));
                } else {
                  tasks.push(SecureStore.deleteItemAsync('cloudName'));
                }

                if (cloudKey && cloudKey.length > 0) {
                  tasks.push(SecureStore.setItemAsync('cloudApiKey', cloudKey));
                } else {
                  tasks.push(SecureStore.deleteItemAsync('cloudApiKey'));
                }

                if (cloudSecret && cloudSecret.length > 0) {
                  tasks.push(SecureStore.setItemAsync('cloudApiSecret', cloudSecret));
                } else {
                  tasks.push(SecureStore.deleteItemAsync('cloudApiSecret'));
                }

                await Promise.all(tasks);

                setUserDetails((prev) => ({ ...(prev || {}), hfStored: !!hfKey, cloudStored: !!cloudName }));

                Alert.alert('Saved', 'Credentials saved securely on this device');
              } catch (err) {
                //console.error('Error saving credentials locally:', err);
                Alert.alert('Save failed', err?.message || 'Unknown error');
              }
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16, fontWeight: "bold" }}>Save Credentials</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.WHITE,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    marginTop: 40,
  },
  profileCard: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: Colors.GRAY,
    marginBottom: 20,
  },
  signOutContainer: {
    width: '100%',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 50,
  },
})