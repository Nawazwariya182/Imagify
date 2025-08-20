import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import GlobalApi from '../../Services/GlobalApi'
import Colors from '../../constants/Colors'

export default function AiFeaturedModel() {
    const [featuredList, setFeaturedList] = useState([])
    const router = useRouter()

    useEffect(() => {
        GetAiModelFeaturedList()
    }, [])

    const GetAiModelFeaturedList = async () => {
        const result = await GlobalApi.GetFeaturedCategoryList()
        setFeaturedList(result.data.data)
        // //console.log(result.data.data)
    }
    const onClick = (item) => {
        router?.push({
            pathname: '/FormInput',
            params: item
        })
    }
    return (
        <View style={{ paddingHorizontal: 10, paddingVertical: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>FEATURED</Text>
            <FlatList
                data={featuredList}
                numColumns={1}
                style={{ marginTop: 5 }}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        style={{
                            flex: 1,
                            width: '100%',
                            alignItems: 'center',
                            marginVertical: 5,
                        }}
                        onPress={() => onClick(item)}
                        activeOpacity={0.7}
                    >
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                width: '100%',
                                padding: 10,
                                borderRadius: 9,
                                backgroundColor: Colors.LIGHTGRAY,
                                borderColor: Colors.GOLD,
                                borderWidth: 2,
                                gap: 5
                            }}
                        >
                            <Image
                                source={{ uri: item?.icon?.url }}
                                style={{ width: 55, height: 55, marginRight: 15 }}
                            />
                            <Text style={{ fontSize: 40, textAlign: 'left', flexShrink: 1, fontWeight: 'bold' }}>{item?.name}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}