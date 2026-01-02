import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const newsData = [
  {
    id: "1",
    title: "Free Health Camp",
    date: "10 Feb 2025",
    description: "Free health checkup camp for all patients on Sunday.",
  },
  {
    id: "2",
    title: "New Doctor Joined",
    date: "08 Feb 2025",
    description: "Cardiologist Dr. Sharma has joined our hospital.",
  },
  {
    id: "3",
    title: "Emergency Services Update",
    date: "05 Feb 2025",
    description: "24x7 emergency services are now fully operational.",
  },
];

export default function News({ navigation, route }) {
  // ✅ header safe data
  const headerTitle = route?.params?.headerTitle || "Hospital News";
  const headerIcon = route?.params?.headerIcon || "newspaper";

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>{item.date}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* ===== HEADER (SAME AS PROFILE) ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>{headerTitle}</Text>

        <Ionicons name={headerIcon} size={26} color="white" />
      </View>

      {/* ===== LIST ===== */}
      <FlatList
        contentContainerStyle={{ padding: 15 }}
        data={newsData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  /* HEADER SAME AS PROFILE */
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

  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
  },
  date: {
    fontSize: 12,
    color: "gray",
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: "#333",
  },
});
