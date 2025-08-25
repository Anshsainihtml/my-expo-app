import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';


const articles = [
  {
    id: 1,
    image: require('../assets/images/slider2.jpg'), // Replace with your image
    title: 'Victim-centric laws to ensure swift and timely justice: Shri Amit Shah',
    date: '21-08-2025',
  },
  {
    id: 2,
    image: require('../assets/images/slider2.jpg'), // Replace with your image
    title: 'Unity and progress: Core values of our movement',
    date: '15-01-2024',
  },
   {
    id: 3,
    image: require('../assets/images/slider2.jpg'), // Replace with your image
    title: 'Unity and progress: Core values of our movement',
    date: '15-01-2024',
  },
   {
    id: 4,
    image: require('../assets/images/slider2.jpg'), // Replace with your image
    title: 'Unity and progress: Core values of our movement',
    date: '15-01-2024',
  },
  // Add more articles as needed
];

export default function InterviewArticles() {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>INTERVIEW & ARTICLES </Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All  </Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {articles.map(article => (
          <View key={article.id} style={styles.card}>
            <Image source={article.image} style={styles.image} />
            <Text style={styles.title}>{article.title}</Text>
            <View style={styles.dateRow}>
              <FontAwesome name="calendar" size={16} color="#ff9800" />
              <Text style={styles.date}>{article.date}</Text>
            </View>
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
    width: 310,
    backgroundColor: '#fff',
    borderRadius: 16,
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
    height: 250,
    borderRadius: 10,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    color: '#222',
    fontWeight: '500',
    marginBottom: 17,
  },
  dateRow: {
       flexDirection: 'row',
    alignItems: 'center',
     marginBottom: 17,
  },
  date: {
    color: '#ff9800',
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 16,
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