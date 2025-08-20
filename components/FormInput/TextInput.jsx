import { View, Text, TextInput } from 'react-native'

export default function TextInputComponent({ userInputValue }) {
    return (
        <View style={{ marginVertical: 5 }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', marginTop: 10 }}>Enter Your Prompt</Text>
            <TextInput placeholder="Enter text" style={{ backgroundColor: '#e9e9e9ff', padding: 15, borderRadius: 15 , marginTop: 10}} 
            onChangeText={(text) => userInputValue(text)}
            numberOfLines={5} 
            multiline={true} 
            textAlignVertical='top'
            />
        </View>
    )
}