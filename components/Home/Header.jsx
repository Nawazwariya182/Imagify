import { Image, StyleSheet, Text, View } from 'react-native'
import Colors from '../../constants/Colors'
import { useUser } from '@clerk/clerk-expo'
import { UserDetailContext } from '../../context/UserDetailContext'
import { useContext } from 'react'

export default function Header() {
    const { user } = useUser()
    const { userDetails, setUserDetails } = useContext(UserDetailContext);
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Imagify</Text>
            <View style={styles.container2}>
                <Image
                    source={{ uri: user?.imageUrl }}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.PRIMARY,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 50,
    },
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    container2: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 30,
    },
    credits: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 1,
        borderWidth: 2,
        borderColor: Colors.GRAY,
        borderRadius: 50,
        padding: 1,
    }
})