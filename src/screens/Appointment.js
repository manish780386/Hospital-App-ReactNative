import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Appointment({ navigation, route }) {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  // ✅ header safe data
  const headerTitle = route?.params?.headerTitle || "Appointment Request";
  const headerIcon = route?.params?.headerIcon || "event";

  const submitAppointment = () => {
    if (!doctor || !date || !reason) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    Alert.alert(
      "Success",
      "Your appointment request has been submitted"
    );

    // clear form
    setDoctor("");
    setDate("");
    setReason("");
  };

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

      {/* ===== FORM ===== */}
      <View style={styles.form}>
        <Text style={styles.label}>Doctor Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter doctor name"
          value={doctor}
          onChangeText={setDoctor}
        />

        <Text style={styles.label}>Appointment Date</Text>
        <TextInput
          style={styles.input}
          placeholder="DD / MM / YYYY"
          value={date}
          onChangeText={setDate}
        />

        <Text style={styles.label}>Reason</Text>
        <TextInput
          style={[styles.input, { height: 90 }]}
          placeholder="Enter reason"
          multiline
          value={reason}
          onChangeText={setReason}
        />

        <TouchableOpacity style={styles.button} onPress={submitAppointment}>
          <Text style={styles.buttonText}>Submit Request</Text>
        </TouchableOpacity>
      </View>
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

  form: {
    padding: 20,
  },

  label: {
    fontSize: 15,
    marginBottom: 5,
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
    backgroundColor: "#455a64",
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
