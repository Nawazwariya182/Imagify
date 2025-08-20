import { Image, ScrollView, Text } from 'react-native'

export default function HFdetails() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
        How to Get Your Hugging Face API Key
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        1. Go to the Hugging Face website:{' '}
        <Text style={{ color: 'blue' }}>https://huggingface.co/</Text>
      </Text>
      <Image
        source={require('./../assets/images/hf-step1.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        2. If you don&apos;t have an account, click on <Text style={{ fontWeight: 'bold' }}>Sign Up</Text> and create one. If you already have an account, click <Text style={{ fontWeight: 'bold' }}>Log In</Text> and enter your credentials.
      </Text>
      <Image
        source={require('./../assets/images/hf-step2.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        3. Once logged in, click on your profile picture at the top right corner and select <Text style={{ fontWeight: 'bold' }}>Settings</Text> from the dropdown menu.
      </Text>
      <Image
        source={require('./../assets/images/hf-step3.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        4. In the Settings page, navigate to the <Text style={{ fontWeight: 'bold' }}>Access Tokens</Text> tab on the left sidebar.
      </Text>
      <Image
        source={require('./../assets/images/hf-step4.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        5. Click on <Text style={{ fontWeight: 'bold' }}>New token</Text> to create a new API key.
      </Text>
      <Image
        source={require('./../assets/images/hf-step5.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        6. Give your token a name, select the desired role (usually <Text style={{ fontWeight: 'bold' }}>Read</Text>), and click <Text style={{ fontWeight: 'bold' }}>Generate</Text>.
      </Text>
      <Image
        source={require('./../assets/images/hf-step6.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginBottom: 8 }}>
        7. Copy your new API key and keep it safe. You will need it to access Hugging Face APIs.
      </Text>
      <Image
        source={require('./../assets/images/hf-step7.png')}
        style={{ width: '100%', height: 200, marginBottom: 16, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 16, marginTop: 16 }}>
        That&apos;s it! You now have your Hugging Face API key.
      </Text>
    </ScrollView>
  )
}