import { useUser } from '@clerk/clerk-expo';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Text, TouchableOpacity, View } from 'react-native';
// import ImageUpload from '../components/FormInput/ImageUpload';
import TextInputComponent from '../components/FormInput/TextInput';
import Colors from '../constants/Colors';
import { UserDetailContext } from '../context/UserDetailContext';
import GlobalApi from '../Services/GlobalApi';

export default function FormInput() {
    const params = useLocalSearchParams();
    const user = useUser();
    const [aiModel, setAiModel] = useState();
    const [userInput, setUserInput] = useState("");
    const [uploadedImage, setUploadedImage] = useState("");
    const { userDetails } = useContext(UserDetailContext);
    const [cloudinaryUrl, setCloudinaryUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        //console.log("params:" + JSON.stringify(params));
        setAiModel(params);
    }, []);

    const onGenerateImage = async () => {
        setLoading(true);
        const [hfStored, cName, cKey, cSecret] = await Promise.all([
            SecureStore.getItemAsync('hfApiKey'),
            SecureStore.getItemAsync('cloudName'),
            SecureStore.getItemAsync('cloudApiKey'),
            SecureStore.getItemAsync('cloudApiSecret'),
        ]);

        const data = {
            aiModelName: aiModel?.aiModelName,
            inputPrompt: userInput,
            defaultPrompt: aiModel?.defaultPrompt,
            apiKey: hfStored || userDetails?.hfApiKey,
            cloudName: cName || userDetails?.cloudName,
            cloudApiKey: cKey || userDetails?.cloudApiKey,
            cloudApiSecret: cSecret || userDetails?.cloudApiSecret,
        }
        //console.log(data?.aiModelName)
        //console.log(data?.inputPrompt)
        //console.log(data?.defaultPrompt)
        try {
            const response = await GlobalApi.aiGenerateImage(data);
            const returnedUrl = response.data?.imageUrl || "";

            //console.log("Image generated successfully:", response.data);
            //console.log("Cloudinary URL:", returnedUrl);

            if (returnedUrl) {
                await GlobalApi.AddAiImageRecord({
                    userEmail: userDetails?.userEmail,
                    imageUrl: returnedUrl,
                });

                setCloudinaryUrl(returnedUrl);
                setLoading(false);
                router.push({
                    pathname: '/ViewAiImage',
                    params: {
                        ImageUrl: returnedUrl,
                        prompt: userInput,
                    },
                });
            } else {
                setLoading(false);
                //console.error('HF response did not include an imageUrl', response.data);
                Alert.alert('No image returned', 'The AI service did not return an image URL. Please try again or check logs.');
            }
        } catch (error) {
            setLoading(false);
            const status = error?.response?.status;
            if (status === 400) {
                Alert.alert(
                    'Hugging Face limit reached',
                    'Your Hugging Face API limit has been exceeded. Wait for monthly credits to reset or change the access token in Profile -> Save Credentials and try again.',
                    [
                        {
                            text: 'Open Profile',
                            onPress: () => router.push('(tabs)/profile')
                        },
                        { text: 'OK', style: 'cancel' },
                    ]
                );
            } else {
                Alert.alert('Error generating image', error?.response?.data?.message || error?.message || 'Unknown error');
            }
        }
        // setLoading(false);
    };

    return (
        <View style={{ padding: 20, backgroundColor: '#fff', height: '100%' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{aiModel?.name}</Text>
            <View style={{ marginBottom: 20 }}>
                {aiModel?.userImageUpload != "true" ? <TextInputComponent userInputValue={(text) => setUserInput(text)} /> : <ImageUpload UploadedImage={(uri) => setUploadedImage(uri)} />}
                <Text style={{ fontSize: 13, marginTop: 10, color: Colors.GRAY }}>NOTE: 1 Credit will be used to generate an image</Text>
                <TouchableOpacity
                    style={{
                        backgroundColor: Colors.PRIMARY,
                        padding: 15,
                        borderRadius: 10,
                        marginTop: 20,
                        width: '100%',
                        alignItems: 'center'
                    }}
                    onPress={onGenerateImage}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Generate Image</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    )
}
