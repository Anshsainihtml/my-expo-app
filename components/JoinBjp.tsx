import { FontAwesome5, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type MyProps = {
  text1?: string;
  text2?: string;
  text3?: string;
};

export default function JoinBjp(props: MyProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={[styles.card, { borderColor: '#ff6f00' }]}>
        <Image
             source={require('../assets/images/bjpIcon.jpg')} // Replace with your event image
             style={styles.image}
             resizeMode="cover"
           />
        <Text style={[styles.label, { color: '#ff6f00' }]}>{props.text1}</Text>
      </TouchableOpacity>
        {props.text2=="Make Donation" ? (
             <TouchableOpacity style={[styles.card, { borderColor: '#2962ff' }]}>
         <MaterialCommunityIcons name="currency-inr" size={32} color="#2962ff" />
        <Text style={[styles.label, { color: '#2962ff' }]}>{props.text2}</Text>
      </TouchableOpacity>
        ) :  <TouchableOpacity style={[styles.card, { borderColor: 'green' }]}>
        <MaterialCommunityIcons name="broadcast" size={28} color="green" />
        <Text style={[styles.label, { color: 'green' }]}>{props.text2}</Text>
        </TouchableOpacity>
      }
     {props.text3=="Join as Volunter" ? (

      <TouchableOpacity style={[styles.card, { borderColor: '#4e342e' }]}>
        <FontAwesome5 name="hands-helping" size={32} color="#4e342e" />
        <Text style={[styles.label, { color: '#4e342e' }]}>{props.text3}</Text>
      </TouchableOpacity> 
     ) : (
      <TouchableOpacity style={[styles.card, { borderColor: 'black' }]}>
        <MaterialCommunityIcons name="stairs-up" size={28} color="black" />
        <Text style={[styles.label, { color: 'black' }]}>{props.text3}</Text>
        </TouchableOpacity>
     )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 4,
    marginTop: 40,
    // position: "relative",
    // right: 10
  },
  card: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 18,
    marginHorizontal: 4,
    backgroundColor: '#fff',
    elevation: 2,
  },
  label: {
    marginTop: 8,
    fontWeight: 'bold',
    fontSize: 15,
  },
  image:{
    height: 30,
    width: 35
  }
});