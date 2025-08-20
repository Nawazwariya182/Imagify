import { useRouter } from 'expo-router'
import { useContext, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import GlobalApi from '../../Services/GlobalApi'
import { UserDetailContext } from '../../context/UserDetailContext'

export default function UserGeneratedImages() {
  const { userDetails } = useContext(UserDetailContext)
  const router = useRouter()
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const fetchImages = async () => {
    try {
      setLoading(true)
      const res = await GlobalApi.GetUserGeneratedImages(userDetails?.userEmail || '')
      const records = res?.data?.data || []
      const filtered = records.filter((item) => {
        const attrs = item?.attributes || item
        const url = attrs?.imageUrl || attrs?.image || ''
        return !!url
      })
      setImages(filtered)
    } catch (err) {
      //console.error('Failed to fetch user images:', err?.response?.data || err.message || err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    if (userDetails?.userEmail) fetchImages()
  }, [userDetails])

  const renderItem = ({ item }) => {
    const attrs = item?.attributes || item
    const url = attrs?.imageUrl || attrs?.image || ''
    const prompt = attrs?.prompt || attrs?.inputPrompt || ''
    if (!url) return null
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => router.push({ pathname: '/ViewAiImage', params: { ImageUrl: url, prompt } })}
      >
        <Image source={{ uri: url }} style={styles.image} />
        <Text style={styles.prompt} numberOfLines={2}>{prompt}</Text>
      </TouchableOpacity>
    )
  }

  if (loading && !refreshing) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        keyExtractor={(item) => String(item.id || item._id || item?.attributes?.id || JSON.stringify(item))}
        renderItem={renderItem}
        numColumns={2}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchImages(); }} />}
        ListEmptyComponent={() => (
          <View style={styles.empty}><Text>No generated images yet</Text></View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  item: { flex: 1, margin: 6 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 10 },
  placeholder: { backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' },
  prompt: { marginTop: 6, fontSize: 12, color: '#444' },
  empty: { padding: 20, alignItems: 'center' },
})
