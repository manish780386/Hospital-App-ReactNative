import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Doctors({ navigation }) {
  const doctors = [
    {
      id: "1",
      name: "Dr. Amit Sharma",
      specialization: "Cardiologist",
      timing: "10:00 AM - 2:00 PM",
      phone: "9876543210",
    },
    {
      id: "2",
      name: "Dr. Neha Verma",
      specialization: "Gynecologist",
      timing: "11:00 AM - 4:00 PM",
      phone: "9876543222",
    },
    {
      id: "3",
      name: "Dr. Rahul Singh",
      specialization: "Orthopedic",
      timing: "9:00 AM - 1:00 PM",
      phone: "9876543333",
    },
  ];

  const callDoctor = (phone) => {
    Alert.alert("Call Doctor", `Calling ${phone}`);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>{item.specialization}</Text>
        <Text style={styles.text}>Timing: {item.timing}</Text>
      </View>

      <TouchableOpacity
        style={styles.callBtn}
        onPress={() => callDoctor(item.phone)}
      >
        <Ionicons name="call" size={22} color="white" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ===== HEADER (COMMON) ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Doctor List</Text>

        <Ionicons name="medkit" size={26} color="white" />
      </View>

      <View style={styles.container}>
        <FlatList
          data={doctors}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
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
    flex: 1,
    padding: 15,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  text: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  callBtn: {
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 50,
  },
});
