import React from 'react'
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

 export default function Ending() {
  return (
    <View style={styles.container}>
            <Image
                    source={require('../assets/images/slider1.jpg')} // Replace with your event image
                    style={styles.eventImage}
                    resizeMode="cover"
            />
    </View>
  )
}

const styles = StyleSheet.create({
    eventImage: {
            height: 300,
            width: 350,
            margin: 20,
            borderRadius: 10
    },
    container:{
        width: 350,
        height: 300,
        marginBottom: 60,
    }
})

