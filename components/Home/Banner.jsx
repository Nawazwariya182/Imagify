import { Image, StyleSheet, Text, View } from 'react-native'
import Colors from '../../constants/Colors'
import { TouchableOpacity } from 'react-native'
import { router } from 'expo-router'

export default function Banner() {
  return (
    <View style={{ marginTop: 20 }}>
      <Image source={require('./../../assets/images/banner.jpg')} style={{ width: '100%', height: 200,  borderRadius:15 }} />
      <View style={{ position: 'absolute', top: 20, left: 20, right: 20 }}>
        <Text style={{ color: Colors.WHITE, fontSize: 30, fontWeight: 'bold' }}>Turn Words</Text>
        <Text style={{ fontSize: 25, fontWeight: 'bold', color: Colors.GOLD }}>Into Art</Text>
      </View>
      <TouchableOpacity style={{ position: 'absolute', bottom: 20, right: 20, borderWidth: 2, borderColor: Colors.GOLD, borderRadius: 50, padding: 10, width: 102 }} onPress={() => {router.push('/(tabs)/collection')}}>
        <Text style={{ color: Colors.WHITE, fontSize: 20, fontWeight: 'bold', paddingHorizontal:5 }}>Explore</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({})