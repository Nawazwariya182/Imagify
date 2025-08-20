import * as FileSystem from 'expo-file-system'
import * as MediaLibrary from 'expo-media-library'
import { useLocalSearchParams } from 'expo-router'
import * as Sharing from 'expo-sharing'
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native'
import Colors from '../constants/Colors'

export default function ViewAiImage() {
    const params = useLocalSearchParams();

    const handleDownload = async () => {
        try {
            const uri = params?.ImageUrl;
            if (!uri) return;
            const filename = `downloaded-image-${Date.now()}.jpg`;
            const fileUri = FileSystem.cacheDirectory + filename;
            const { status } = await MediaLibrary.requestPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission required', 'Please allow media library access to save images.');
                return;
            }
            const downloadRes = await FileSystem.downloadAsync(uri, fileUri);
            await MediaLibrary.saveToLibraryAsync(downloadRes.uri);
            Alert.alert('Downloaded', 'Image has been saved to your gallery.');
        } catch (e) {
            Alert.alert('Error', 'Failed to download image.');
        }
    };

    const handleShare = async () => {
        try {
            const uri = params?.ImageUrl;
            if (!uri) return;
            const fileUri = FileSystem.cacheDirectory + 'shared-image.jpg';
            await FileSystem.downloadAsync(uri, fileUri);
            await Sharing.shareAsync(fileUri);
        } catch (e) {
            Alert.alert('Error', 'Failed to share image.');
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>View AI Image</Text>
            <Image
                source={{ uri: params?.ImageUrl }}
                style={{ width: '100%', height: 500, borderRadius: 10, marginTop: 10, resizeMode: 'cover' }}
                resizeMode="cover"
            />
            <Text style={{ fontSize: 16, marginTop: 10, color: 'gray' }}>Prompt: {params?.prompt}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                <TouchableOpacity
                    style={{
                        flex: 1,
                        backgroundColor: Colors.PRIMARY,
                        padding: 15,
                        borderRadius: 8,
                        alignItems: 'center',
                        marginRight: 10,
                    }}
                    onPress={handleDownload}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Download</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={{
                        flex: 1,
                        backgroundColor: Colors.PRIMARY,
                        padding: 15,
                        borderRadius: 8,
                        alignItems: 'center',
                        marginLeft: 10,
                    }}
                    onPress={handleShare}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Share</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}