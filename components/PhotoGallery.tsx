import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';

const photos = [
  {
    id: 1,
    image: require('../assets/images/slider1.jpg'), // Replace with your image
    title: 'Press conference of BJP National Spokesperson Syed Zafar Islam',
    date: '19-08-2025',
  },
  {
    id: 2,
    image: require('../assets/images/slider2.jpg'), // Replace with your image
    title: 'Press conference of BJP National Spokesperson',
    date: '18-08-2025',
  },
  // Add more photos as needed
];

export default function PhotoGallery() {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>PHOTO GALLERY </Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All  </Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {photos.map(photo => (
          <View key={photo.id} style={styles.card}>
            <Image source={photo.image} style={styles.image} />
            <Text style={styles.title}>{photo.title}</Text>
            <Text style={styles.date}>{photo.date}</Text>
            <View style={styles.socialRow}>
              <TouchableOpacity>
                <FontAwesome name="twitter" size={20} color="#1da1f2" style={styles.icon} />
              </TouchableOpacity>
              <TouchableOpacity>
                <FontAwesome name="facebook" size={20} color="#1877f3" style={styles.icon} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Feather name="share-2" size={20} color="#4a4a4a" style={styles.icon} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 55,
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
    width: 310,
    backgroundColor: '#fff',
    borderRadius: 1,
    marginLeft: 12,
    marginRight: 4,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    color: '#222',
    fontWeight: '500',
    marginBottom: 4,
  },
  date: {
    color: '#0b2c99ff',
    fontSize: 16,
    marginBottom: 8,
    marginTop: 10,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 6,
  },
  icon: {
    marginRight: 16,
  },
});