import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const appointmentData = [
  {
    id: "1",
    doctor: "Dr. Rajesh Sharma",
    department: "Cardiology",
    date: "15 Feb 2025",
    time: "10:30 AM",
    status: "Pending",
  },
  {
    id: "2",
    doctor: "Dr. Neha Verma",
    department: "Gynecology",
    date: "18 Feb 2025",
    time: "12:00 PM",
    status: "Approved",
  },
  {
    id: "3",
    doctor: "Dr. Amit Singh",
    department: "Orthopedic",
    date: "05 Feb 2025",
    time: "09:00 AM",
    status: "Completed",
  },
];

export default function MyAppointment({ navigation, route }) {
  // ✅ HEADER DATA (safe)
  const headerTitle = route?.params?.headerTitle || "My Appointments";
  const headerIcon = route?.params?.headerIcon || "calendar";

  const getStatusColor = (status) => {
    if (status === "Approved") return "#2e7d32";
    if (status === "Pending") return "#f9a825";
    return "#616161";
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.doctor}>{item.doctor}</Text>
      <Text style={styles.text}>Department: {item.department}</Text>
      <Text style={styles.text}>Date: {item.date}</Text>
      <Text style={styles.text}>Time: {item.time}</Text>

      <View
        style={[
          styles.statusBox,
          { backgroundColor: getStatusColor(item.status) },
        ]}
      >
        <Text style={styles.statusText}>{item.status}</Text>
      </View>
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
        data={appointmentData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 15 }}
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
  doctor: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    marginBottom: 2,
  },
  statusBox: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});
