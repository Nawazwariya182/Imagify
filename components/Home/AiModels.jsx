import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import GlobalApi from '../../Services/GlobalApi'
import Colors from '../../constants/Colors'

export default function AiModels({ type }) {
    const [aiModel, setaiModel] = useState([])
    const router = useRouter()
    const screenWidth = Dimensions.get('window').width
    const numColumns = 3
    const spacing = 10
    const itemWidth = Math.floor((screenWidth - spacing * (numColumns + 1)) / numColumns)
    useEffect(() => {
        GetAiModels()
    }, [])

    const GetAiModels = async () => {
        const result = await GlobalApi.GetAiModel(type)
        setaiModel(result.data.data)
        //console.log(result.data.data)
    }
    const onClick = (item) => {
        router?.push({
            pathname: '/FormInput',
            params: item
        })
    }
    return (
        <View>
            <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                marginTop: 10,
                marginBottom: 10,
                paddingHorizontal: 10
            }}
            >{type?.toUpperCase()}</Text>
            <FlatList
                data={aiModel}
                numColumns={numColumns}
                columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: spacing }}
                contentContainerStyle={{ paddingBottom: 24 }}
                keyExtractor={(item, idx) => item?.id?.toString() || idx.toString()}
                renderItem={({ item, index }) => (
                    <View style={[styles.itemContainer, { width: itemWidth, marginBottom: spacing }]}> 
                        <TouchableOpacity style={[styles.card, { width: itemWidth, height: Math.round(itemWidth * 1.2) }]} onPress={() => onClick(item)}>
                            <Image
                                source={{ uri: item?.banner?.url }}
                                style={[styles.image, { width: itemWidth, height: Math.round(itemWidth * 1.2) }]}
                            />
                            <View style={styles.labelWrap}>
                                <Text style={styles.labelText} numberOfLines={1}>{item?.name}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    itemContainer: {
        // left/right spacing is handled by columnWrapperStyle
    },
    card: {
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 3,
        borderColor: Colors.GOLD,
        backgroundColor: '#000'
    },
    image: {
        resizeMode: 'cover'
    },
    labelWrap: {
        position: 'absolute',
        bottom: 6,
        left: 6,
        right: 6,
        alignItems: 'center'
    },
    labelText: {
        fontSize: 14,
        color: '#fff',
        fontWeight: '700'
    }
})