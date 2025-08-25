import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

const cards = [
  {
    id: 1,
    image: require('../assets/images/slider1.jpg'), // Replace with your image
    title: '11 years of SEVA',
  },
  {
    id: 2,
    image: require('../assets/images/slider2.jpg'), // Add more images as needed
    title: 'Another Achievement',
  },
  {
    id: 3,
    image: require('../assets/images/slider2.jpg'), // Add more images as needed
    title: 'Another Achievement',
  },
  // Add more cards as needed
];

export default function ModiGovernment() {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>MODI GOVERNMENT 2.0 </Text>
        <Text style={styles.viewAll}>View All </Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {cards.map(card => (
          <View key={card.id} style={styles.card}>
            <Image source={card.image} style={styles.image} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{card.title}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 18,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 8,
    justifyContent: 'space-between',
  },
   header:{
      fontSize: 20, 
  },
  viewAll: {
    fontSize: 18,
    backgroundColor: "orange",
    padding: 10,
    paddingInline: 15,
    borderRadius: 20,
    opacity: 0.8
  },
  card: {
    width: 330,
    height: 460,
    backgroundColor: '#fff',
    borderRadius: 0,
    marginLeft: 12,
    marginRight: 4,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 12,
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});