import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const notifications = [
  {
    id: "1",
    title: "Appointment Confirmed",
    message: "Your appointment with Dr. Sharma is confirmed for tomorrow.",
  },
  {
    id: "2",
    title: "Report Ready",
    message: "Your blood test report is now available.",
  },
  {
    id: "3",
    title: "Medicine Reminder",
    message: "Please take your morning medicine at 9 AM.",
  },
];

export default function Notifications({ navigation, route }) {
  // ✅ header safe values
  const headerTitle = route?.params?.headerTitle || "Patient Alerts";
  const headerIcon = route?.params?.headerIcon || "notifications";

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
        data={notifications}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Ionicons name="alert-circle" size={24} color="#2563eb" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
            </View>
          </View>
        )}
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
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  message: {
    fontSize: 14,
    color: "#555",
    marginTop: 3,
  },
});
