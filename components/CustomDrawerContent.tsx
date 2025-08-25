import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import HomeScreen from '../app/(drawer)/(tabs)/index'; // Replace with your home component
import { View, Image,Text } from 'react-native';
import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';
// ...import other screens...

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props:any) {
  return (
    <DrawerContentScrollView {...props}>
      {/* Logo and Title */}
      <View style={{ alignItems: 'center', marginVertical: 20 }}>
        {/* Replace with your logo */}
        <Image source={require('../assets/images/bjp-logo.png')} style={{ width: 60, height: 60 }} />
        <Text style={{ color: '#ff6f00', fontWeight: 'bold', fontSize: 18, marginTop: 8 }}>BHARATIYA JANATA PARTY</Text>
      </View>
      {/* Menu Items */}
      <DrawerItem
        label="Home"
        onPress={() => props.navigation.navigate("Home")}
        icon={({ color, size }) => <FontAwesome5 name="home" size={size} color={color} />}
      />
      <DrawerItem
        label="The Party"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="users" size={size} color={color} />}
      />
      <DrawerItem
        label="Leadership"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="user-tie" size={size} color={color} />}
      />
      <DrawerItem
        label="Morcha"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="users-cog" size={size} color={color} />}
      />
      <DrawerItem
        label="Media Resources"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="photo-video" size={size} color={color} />}
      />
      <DrawerItem
        label="Literature"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="book" size={size} color={color} />}
      />
      <DrawerItem
        label="Organisation"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="sitemap" size={size} color={color} />}
      />
      <DrawerItem
        label="Upcoming Events"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="calendar" size={size} color={color} />}
      />
      <DrawerItem
        label="Our Journey"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="route" size={size} color={color} />}
      />
      <DrawerItem
        label="BJP Live"
        onPress={() => {}}
        icon={({ color, size }) => <FontAwesome5 name="broadcast-tower" size={size} color={color} />}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 24 }}>
        {/* Use your favorite icon library */}
         <FontAwesome name="facebook" size={28} color="#1877f3" />
      <FontAwesome name="twitter" size={28} color="#1da1f2" />
      <FontAwesome name="youtube" size={28} color="#ff0000" />
      <FontAwesome name="instagram" size={28} color="#e1306c" />
      <FontAwesome name="whatsapp" size={28} color="#25d366" />
      </View>
    </DrawerContentScrollView>
  );
}

// Replace <Icon /> with your icon component, e.g. from react-native-vector-icons

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={props => <CustomDrawerContent {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Drawer.Screen name="Home" component={HomeScreen} />
        {/* Add other screens here */}
      </Drawer.Navigator>
    </NavigationContainer>
  );
}