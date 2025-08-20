import { Image, ScrollView, Text, View } from 'react-native'

export default function CloudDetails() {
    return (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
                How to Get Your Cloudinary Credentials
            </Text>

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                1. Go to the Cloudinary dashboard: <Text style={{ color: 'blue' }}>https://cloudinary.com/</Text>
            </Text>

            <Image
                source={require('./../assets/images/cloud-step0.png')}
                style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
            />

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                2. Sign in or create an account. After signing in, open your Cloudinary console (click on the avatar / account menu and choose "Dashboard").
            </Text>

            <Image
                source={require('./../assets/images/cloud-step1.png')}
                style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
            />

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                3. In the Dashboard, you will see your account details. The <Text style={{ fontWeight: 'bold' }}>Cloud name</Text> is shown under the account details section.
            </Text>

            <Image
                source={require('./../assets/images/cloud-step2.png')}
                style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
            />

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                4. To get API Key and API Secret, Click Go to <Text style={{ fontWeight: 'bold' }}>API Keys</Text>. In the API Keys page, Click the <Text style={{ fontWeight: 'bold' }}>Generate New API Key</Text> or <Text style={{ fontWeight: 'bold' }}>API</Text> and Give the Confirmation Code and click approve.
            </Text>

            <Image
                source={require('./../assets/images/cloud-step3.png')}
                style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
            />

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                5. Copy the <Text style={{ fontWeight: 'bold' }}>API Key</Text> and <Text style={{ fontWeight: 'bold' }}>API Secret</Text>. Keep the API Secret private — treat it like a password.
            </Text>

            <Image
                source={require('./../assets/images/cloud-step4.png')}
                style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
            />

            <Text style={{ fontSize: 16, marginBottom: 8 }}>
                6. Security note: Do not expose your API Secret in public repositories or client-side code. Prefer storing it securely on the server or in device secure storage. In this app we store Cloudinary credentials using device secure storage (expo-secure-store) so they aren't placed in version control.
            </Text>

            <View style={{ height: 20 }} />
            <Text style={{ fontSize: 16 }}>
                That's it — you now have your Cloud name, API Key, and API Secret ready to use in the app.
            </Text>
        </ScrollView>
    )
}
