import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Medicine({ navigation }) {
  const [medicineName, setMedicineName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  const submitRequest = () => {
    if (!medicineName || !quantity) {
      Alert.alert("Error", "Please enter medicine name and quantity");
      return;
    }

    Alert.alert("Success", "Your medicine request has been submitted");

    setMedicineName("");
    setQuantity("");
    setNote("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ===== HEADER (SAME DESIGN) ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Medicine Request</Text>

        <Ionicons name="medkit" size={26} color="white" />
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Medicine Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter medicine name"
          value={medicineName}
          onChangeText={setMedicineName}
        />

        <Text style={styles.label}>Quantity</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter quantity (e.g. 10)"
          keyboardType="numeric"
          value={quantity}
          onChangeText={setQuantity}
        />

        <Text style={styles.label}>Doctor Prescription / Note</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Optional note"
          multiline
          value={note}
          onChangeText={setNote}
        />

        <TouchableOpacity style={styles.button} onPress={submitRequest}>
          <Text style={styles.buttonText}>Submit Request</Text>
        </TouchableOpacity>
      </ScrollView>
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
    padding: 20,
  },
  label: {
    fontSize: 15,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    elevation: 2,
  },
  button: {
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 8,
    marginTop: 25,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
});
