import { Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function UpcomingEventCard() {
  return (
    <View>
      <View style={styles.eventContainer}>
       <Text style={styles.header}>UPCOMMING EVENT</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All  </Text>   
          </TouchableOpacity>
      </View>
    <View style={styles.card}>
      <Image
        source={require('../assets/images/slider1.jpg')} // Replace with your event image
        style={styles.eventImage}
        resizeMode="cover"
      />
      <View style={styles.content}>
       
        <Text style={styles.desc}>
          Share your ideas and suggestions for PM Shri Narendra Modi's #MannKiBaat programme airing on 31st August 2025.
        </Text>
        <View style={styles.socialRow}>
          <TouchableOpacity>
            <FontAwesome name="twitter" size={22} color="#1da1f2" style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <FontAwesome name="facebook" size={22} color="#1877f3" style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Feather name="share-2" size={22} color="#4a4a4a" style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.downloadBtn}>
            <MaterialIcons name="file-download" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </View>
  );
}



  const styles = StyleSheet.create({
  eventContainer:{
      flexDirection: 'row',
       paddingTop: 26,
       justifyContent: "space-between",
       paddingInline: 20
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
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  eventImage: {
    width: '100%',
    height: 400,
    borderRadius: 12,
    marginBottom: 10,
  },
  content: {
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 16,
    color: '#222',
    marginBottom: 6,
  },
  bold: {
    fontWeight: 'bold',
  },
  mannKiBaat: {
    color: '#e65100',
    fontWeight: 'bold',
    fontSize: 18,
  },
  dateText: {
    color: '#888',
    fontSize: 13,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  badge: {
    backgroundColor: '#ff9800',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#fffde7',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ffe0b2',
  },
  infoTitle: {
    color: '#e65100',
    fontWeight: 'bold',
    fontSize: 13,
  },
  infoNumber: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoOr: {
    color: '#888',
    fontSize: 12,
    marginVertical: 2,
  },
  desc: {
    marginTop: 8,
    color: '#333',
    fontSize: 18,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  icon: {
    marginRight: 18,
  },
  downloadBtn: {
    marginLeft: 'auto',
    backgroundColor: '#ff9800',
    borderRadius: 8,
    padding: 6,
  },
});