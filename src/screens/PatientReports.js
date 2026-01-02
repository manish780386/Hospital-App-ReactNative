import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PatientReports({ navigation, route }) {
  // ✅ HEADER DATA (safe)
  const headerTitle = route?.params?.headerTitle || "My Reports";
  const headerIcon = route?.params?.headerIcon || "document-text";

  const reports = [
    { id: "1", name: "Blood Test", date: "10 Aug 2025", status: "Completed" },
    { id: "2", name: "X-Ray", date: "15 Aug 2025", status: "Pending" },
    { id: "3", name: "MRI Scan", date: "20 Aug 2025", status: "Completed" },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.reportName}>{item.name}</Text>
      <Text style={styles.text}>Date: {item.date}</Text>
      <Text
        style={[
          styles.status,
          { color: item.status === "Completed" ? "green" : "orange" },
        ]}
      >
        {item.status}
      </Text>
    </TouchableOpacity>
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
        data={reports}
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
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  reportName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  text: {
    marginTop: 5,
    color: "#555",
  },
  status: {
    marginTop: 8,
    fontWeight: "bold",
  },
});
