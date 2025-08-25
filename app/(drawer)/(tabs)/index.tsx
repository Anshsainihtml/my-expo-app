import Ending from '@/components/Ending';
import ImageSlider from '@/components/ImageSlider';
import InterviewArticles from '@/components/InterviewArticles';
import JoinBjp from '@/components/JoinBjp';
import ModiGovernment from '@/components/ModiGovernment';
import PhotoGallery from '@/components/PhotoGallery';
import Topbar from '@/components/Topbar';
import UpcomingEventCard from '@/components/UpcomingEventCard';
import VideoGallery from '@/components/VideoGallery';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';


export default function Home() {
  return (
    
    
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
     
      <View style={styles.container}>
        {/* <Topbar /> */}
        <ImageSlider />
        <JoinBjp text1='Join Bjp' text2="Make Donation" text3="Join as Volunter"/>
        <UpcomingEventCard />
        <InterviewArticles />
        <JoinBjp text1="Kamal Sandesh" text2='BJP Live' text3='Our Journery' />
        <PhotoGallery />
        <ModiGovernment />
        <VideoGallery />
        <Ending />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: "#ececebff"
  },
  text: {
    fontSize: 20,
    marginBottom: 10,
  },
});