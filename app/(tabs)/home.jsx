import { useUser } from '@clerk/clerk-expo'
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native'
import Colors from '../../constants/Colors'
import Header from '../../components/Home/Header'
import Banner from '../../components/Home/Banner'
import AiFeaturedModel from '../../components/Home/AiFeaturedModel'
import AiModels from '../../components/Home/AiModels'
// import { ScrollView } from 'react-native-web'

export default function Home() {
  const { user, isLoaded } = useUser()

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    )
  }

  return (
    <FlatList
      data={[1]}
      style={{
        padding: 10,
        marginTop: 20,
      }}
      renderItem={({ item }) => (
        <View>
          <Header />
          <Banner />
          <AiFeaturedModel />
          {/* <AiModels type={'avatar'} /> */}
          <AiModels type={'style'} />
          <View style={{ height: 30 }}>
          </View>
        </View>
      )}
      nestedScrollEnabled={true}
    />

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 15,
    color: Colors.PRIMARY,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: Colors.GRAY,
  },
})