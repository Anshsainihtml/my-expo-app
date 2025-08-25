import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome, Feather, MaterialIcons } from '@expo/vector-icons';
import { red } from 'react-native-reanimated/lib/typescript/Colors';

const videos = [
  {
    id: 1,
    image: require('../assets/images/slider1.jpg'), // Replace with your video thumbnail
    title: 'BJP National Spokesperson Syed Zafar Islam addresses press conference at BJP headquarters',
    time: '20:30',
    date: '20-08-2025',
    live: true,
  },
  {
    id: 2,
    image: require('../assets/images/slider2.jpg'), // Replace with your video thumbnail
    title: 'BJP National Spokesperson Syed Zafar Islam addresses press conference at BJP headquarters',
    time: '18:00',
    date: '18-08-2025',
    live: false,
  },
  // Add more videos as needed
];

export default function VideoGallery() {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>VIDEO GALLERY </Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All </Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {videos.map(video => (
          <View key={video.id} style={styles.card}>
            <View style={styles.thumbnailContainer}>
              <Image source={video.image} style={styles.image} />
              <View style={styles.playBadge}>
                <FontAwesome name="youtube-play" size={28} color="#fff" />
                {video.live && (
                  <View style={styles.liveBadge}>
                    <Text style={styles.liveText}>LIVE</Text>
                  </View>
                )}
              </View>
            </View>
            <View style={styles.info}>
              <View style={styles.infoRow}>
              <MaterialIcons name="access-time" size={16} color="#888" />
              <Text style={styles.time}>{video.time}</Text>
            </View>
            <Text style={styles.title}>{video.title}</Text>
            <Text style={styles.date}>{video.date}</Text>
            
           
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
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 29,
    marginBottom: 8,
  },
  info: {
   paddingInline: 10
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
    width: 280,
    height: 340,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginLeft: 12,
    marginRight: 4,
    padding: 0,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    height: 180,
    marginBottom: 8,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: '#e53935',
    borderRadius: 6,
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 11,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  time: {
    color: '#888',
    fontSize: 13,
    marginLeft: 4,
  },
  title: {
    fontSize: 18,
    color: '#222',
    fontWeight: '500',
    marginBottom: 4,
  },
  date: {
    color: '#0b3583ff',
    fontSize: 16,
    marginBottom: 8,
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