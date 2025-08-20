import { StyleSheet, Text, View } from 'react-native'
import UserGeneratedImages from '../../components/Home/UserGeneratedImages'

export default function Collection() {
  return (
    <View style={styles.container}>
      <Text style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: '#f0f0f0',
        borderRadius: 999,
        paddingVertical: 10,
        paddingHorizontal: 24,
        alignSelf: 'flex-start',
        overflow: 'hidden'
      }}>
        User Generated Images
      </Text>
      <UserGeneratedImages />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
})