import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

export default function Home({ route, navigation }) {
  const { name, title, mobile } = route.params;
  const [menuVisible, setMenuVisible] = useState(false);

  const menuItems = [
    { title: "Profile", screen: "Profile" },
    { title: "Patient Reports", screen: "PatientReports" },
    { title: "Appointment Request", screen: "Appointment" },
    { title: "News", screen: "News" },
    { title: "Medicine Request", screen: "Medicine" },
    { title: "Contact Us", screen: "Contact" },
    { title: "Doctor List", screen: "Doctors" },
    { title: "Log Out", screen: "Login" },
  ];

  const dashboardItems = [
    {
      title: "My Reports",
      icon: <FontAwesome5 name="users" size={28} color="white" />,
      color: "#2e7d32",
      screen: "PatientReports",
    },
    {
      title: "Request Appointment",
      icon: <MaterialIcons name="event-available" size={28} color="white" />,
      color: "#f57c00",
      screen: "Appointment",
    },
    {
      title: "My Appointment",
      icon: <MaterialIcons name="event-note" size={28} color="white" />,
      color: "#c62828",
      screen: "MyAppointment",
    },
    {
      title: "News",
      icon: <Ionicons name="newspaper" size={28} color="white" />,
      color: "#4e342e",
      screen: "News",
    },
    {
      title: "Gallery",
      icon: <Ionicons name="images" size={28} color="white" />,
      color: "#fdd835",
      screen: "Gallery",
    },
    {
      title: "Medicine Request",
      icon: <Ionicons name="cart" size={28} color="white" />,
      color: "#2ecc71",
      screen: "Medicine",
    },
    {
      title: "Contact Us",
      icon: <Ionicons name="location" size={28} color="white" />,
      color: "#81d4fa",
      screen: "Contact",
    },
  ];

  return (
    <View style={styles.container}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Ionicons name="menu" size={28} color="white" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.hospitalName}>ABC Hospital</Text>
          <Text style={styles.userName}>
            {title}. {name.toUpperCase()}
          </Text>
          <Text style={styles.userMobile}>{mobile}</Text>
        </View>

        {/* 🔔 NOTIFICATION → Notifications PAGE */}
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Notifications", {
              name,
              title,
              mobile,
            })
          }
        >
          <Ionicons name="notifications" size={26} color="white" />
        </TouchableOpacity>
      </View>

      {/* ===== WELCOME ===== */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Welcome to ABC Hospital App</Text>
      </View>

      {/* ===== CONTENT ===== */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.bannerContainer}>
          <Image
            source={require("../assets/hospital_banner.jpg")}
            style={styles.bannerImage}
          />
        </View>

        <View style={styles.grid}>
          {dashboardItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.gridItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={[styles.circle, { backgroundColor: item.color }]}>
                {item.icon}
              </View>
              <Text style={styles.gridText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* ===== FOOTER ===== */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 ABC Hospital</Text>
      </View>

      {/* ===== SIDE MENU ===== */}
      <Modal visible={menuVisible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.menu}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuName}>
                {title}. {name}
              </Text>
              <Text style={styles.menuMobile}>{mobile}</Text>

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setMenuVisible(false)}
              >
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={menuItems}
              keyExtractor={(item) => item.title}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => {
                    setMenuVisible(false);

                    if (item.screen === "Profile") {
                      navigation.navigate("Profile", {
                        name,
                        title,
                        mobile,
                        hospital: "ABC Hospital",
                      });
                    } else {
                      navigation.navigate(item.screen);
                    }
                  }}
                >
                  <Text style={styles.menuText}>{item.title}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    backgroundColor: "#455a64",
    height: 90,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
  },
  headerCenter: { alignItems: "center" },
  hospitalName: {
    color: "#ffeb3b",
    fontSize: 20,
    fontWeight: "bold",
  },
  userName: { color: "white", fontSize: 16, fontWeight: "bold" },
  userMobile: { color: "#e0e0e0", fontSize: 14 },

  welcomeContainer: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 12,
    borderRadius: 12,
    elevation: 3,
    alignItems: "center",
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#455a64",
  },

  bannerContainer: {
    margin: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 5,
  },
  bannerImage: { width: "100%", height: 160 },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    marginTop: 20,
    paddingBottom: 30,
  },
  gridItem: {
    width: "42%",
    alignItems: "center",
    marginBottom: 25,
    backgroundColor: "white",
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 3,
  },
  circle: {
    width: 75,
    height: 75,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  gridText: { fontSize: 14, fontWeight: "600" },

  footer: {
    height: 45,
    backgroundColor: "#455a64",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: { color: "#fff", fontSize: 13 },

  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  menu: { backgroundColor: "white", marginTop: 70, flex: 1 },
  menuHeader: {
    backgroundColor: "#455a64",
    padding: 20,
    position: "relative",
  },
  menuName: { color: "white", fontSize: 18, fontWeight: "bold" },
  menuMobile: { color: "#ddd" },
  menuItem: {
    padding: 15,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },
  menuText: { fontSize: 16 },

  closeBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    backgroundColor: "#ff5252",
    borderRadius: 20,
    padding: 5,
  },
});
 