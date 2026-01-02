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

export default function Contact({ navigation }) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const submitMessage = () => {
    if (!name || !number || !message) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    Alert.alert("Success", "Your message has been sent");
    setName("");
    setNumber("");
    setMessage("");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ===== HEADER (SAME AS PROFILE) ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Contact Us</Text>

        <Ionicons name="call" size={26} color="white" />
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ===== HOSPITAL INFO ===== */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="location" size={22} color="#455a64" />
            <Text style={styles.infoText}>
              ABC Hospital, AB Road, Indore - 452001
            </Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="call" size={22} color="#455a64" />
            <Text style={styles.infoText}>+91 0000000000</Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="mail" size={22} color="#455a64" />
            <Text style={styles.infoText}>support@abchospital.com</Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="alert-circle" size={22} color="red" />
            <Text style={[styles.infoText, { color: "red" }]}>
              Emergency: 108
            </Text>
          </View>
        </View>

        {/* ===== CONTACT FORM ===== */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Send Us a Message</Text>

          <TextInput
            style={styles.input}
            placeholder="Your Name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Your Phone Number"
            value={number}
            onChangeText={setNumber}
            keyboardType="phone-pad"
          />

          <TextInput
            style={[styles.input, { height: 100 }]}
            placeholder="Your Message"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity style={styles.button} onPress={submitMessage}>
            <Text style={styles.buttonText}>Send Message</Text>
          </TouchableOpacity>
        </View>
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
    padding: 15,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    elevation: 3,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#333",
  },
  form: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#455a64",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
