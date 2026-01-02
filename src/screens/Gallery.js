import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const images = [
  { id: "1", img: require("../assets/hospital_banner.jpg") },
  { id: "2", img: require("../assets/hospital_banner.jpg") },
  { id: "3", img: require("../assets/hospital_banner.jpg") },
  { id: "4", img: require("../assets/hospital_banner.jpg") },
  { id: "5", img: require("../assets/hospital_banner.jpg") },
  { id: "6", img: require("../assets/hospital_banner.jpg") },
];

const screenWidth = Dimensions.get("window").width;
const imageSize = screenWidth / 2 - 20;

export default function Gallery({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ===== HEADER (SAME DESIGN) ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Hospital Gallery</Text>

        <Ionicons name="images" size={26} color="white" />
      </View>

      <FlatList
        contentContainerStyle={styles.container}
        data={images}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.imageBox}>
            <Image source={item.img} style={styles.image} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  header: {
    height: 65,
    backgroundColor: "#455a64",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  container: {
    padding: 10,
  },
  imageBox: {
    width: imageSize,
    height: imageSize,
    margin: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
