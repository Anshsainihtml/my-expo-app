import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Drawer } from "expo-router/drawer";
import { Text, TouchableOpacity, View } from "react-native";



export default function DrawerLayout() {
  return (
    <Drawer screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: "#F57C00", // orange bar
        },
        headerTintColor: "black",
        headerTitleAlign: "left",
        headerTitle: "Bharatiya Janata Party",
        headerTitleStyle: {
        fontSize: 21, // Set your desired size
  
        },

        // Left menu button
        headerLeft: () => (
          <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={{ marginLeft: 15 }}>
            <Ionicons name="menu" size={26} color="black" style={{marginRight: 10}} />
          </TouchableOpacity>
        ),

        // Right side icons
        headerRight: () => (
          <View style={{ flexDirection: "row", marginRight: 10 }}>
            <TouchableOpacity onPress={() => alert("Search clicked")}>
              <Ionicons name="search" size={24} color="black" style={{ marginHorizontal: 10 }} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert("Language clicked")}>
              <MaterialIcons name="language" size={24} color="black" style={{ marginHorizontal: 10 }} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert("Notifications clicked")}>
              <Ionicons name="notifications-outline" size={24} color="black" style={{ marginHorizontal: 10 }} />
            </TouchableOpacity>
          </View>
        ),
      })}
      
      > 
      <Drawer.Screen
        name="bjpLogo"
         options={{
    drawerLabel: ({ focused, color }) => (
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <Image
          source={require("../../assets/images/bjpIcon.jpg")}
          style={{ width: 300, height: 200, marginBottom: 4, resizeMode: "contain" }}
        />
        <Text style={{ color: focused ? "tomato" : color, fontSize: 22 }}>
         Bharatiya Janata Party 2
        </Text>
      </View>
    ),
  }}
    
      />
      <Drawer.Screen name="(tabs)" options={{
          title: "Home",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }} />
      
    
      <Drawer.Screen
        name="makeDonation"
        options={{
          title: "Make Donation",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="photoGallery"
        options={{
          title: "Photo Gallery",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="videoGallery"
        options={{
          title: "Video Gallery",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="joinBjp"
        options={{
          title: "Join Bjp",
          drawerIcon: ({ size }) => (
      <Image
        source={require("../../assets/images/bjpIcon.jpg")} // 👈 apna custom image yaha lagao
        style={{ width: size, height: size, resizeMode: "contain" }}
      />
    ),
        }}
      />
      <Drawer.Screen
        name="ourJournery"
        options={{
          title: "Our Journery",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="bjpLive"
        options={{
          title: "Bjp Live",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="kamalSandesh"
        options={{
          title: "Kamal Sandesh",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="joinasVolunter"
        options={{
          title: "Join As Volunter",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="interviewAndArticles"
        options={{
          title: "Interview And Articles",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="upcommingEvent"
        options={{
          title: "Upcomming Event",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="contactUs"
        options={{
          title: "Contact Us",
          drawerIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
   
    </Drawer>
  );
}