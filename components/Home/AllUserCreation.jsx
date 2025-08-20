import { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native'
import GlobalApi from '../../Services/GlobalApi'
// import GlobalApi from '../../../Services/GlobalApi'

export default function AllUserCreation() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const res = await GlobalApi.GetAllUsers()
      const records = res?.data?.data || []
      setUsers(records)
    } catch (err) {
      //console.error('Failed to fetch users:', err?.response?.data || err.message || err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const renderItem = ({ item }) => {
    const attrs = item?.attributes || item
    return (
      <View style={styles.item}>
        <Text style={styles.name}>{attrs?.userName || attrs?.userEmail || attrs?.email || 'Unnamed'}</Text>
        <Text style={styles.email}>{attrs?.userEmail || attrs?.email || ''}</Text>
      </View>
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
        data={users}
        keyExtractor={(item) => String(item.id || item._id || item?.attributes?.id || JSON.stringify(item))}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchUsers(); }} />}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text>No users found</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontSize: 16, fontWeight: '600' },
  email: { fontSize: 14, color: '#666', marginTop: 4 },
  empty: { padding: 20, alignItems: 'center' },
})