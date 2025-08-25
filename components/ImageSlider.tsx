import React, { useRef, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, View } from 'react-native';

const images = [
  require('../assets/images/slider1.jpg'),
  require('../assets/images/slider2.jpg'),
  require('../assets/images/slider2.jpg'),
  require('../assets/images/slider1.jpg'),
  require('../assets/images/slider2.jpg'),

 
];

const { width } = Dimensions.get('window');

export default function ImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const onScroll = (event:any) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(slide);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {images.map((img, idx) => (
          <Image
            key={idx}
            source={img}
            style={styles.image}
            resizeMode="cover"
          />
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {images.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.dot,
              activeIndex === idx && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: -6,
  },
  image: {
    width: width,
    height: 400,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: "center",
    marginTop: 0,
    backgroundColor: "orange",
    height: 57,
  },
  dot: {
    width: 12.5,
    height: 10,
    borderRadius: 6,
    backgroundColor: 'white',
    margin: 5,
    
  },
  activeDot: {
    backgroundColor: '#000000ff',
    opacity: 1,
  },
});