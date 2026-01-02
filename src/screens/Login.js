import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

export default function Login({ navigation }) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("Mr");
  const [mobile, setMobile] = useState("");

  const handleLogin = () => {
    if (!name || !mobile) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (mobile.length !== 10) {
      Alert.alert("Error", "Mobile number must be 10 digits");
      return;
    }

    navigation.replace("Home", {
      name: String(name),
      title: String(title),
      mobile: String(mobile),
    });
  };

  return (
    <View style={styles.container}>
      {/* ===== HOSPITAL BRANDING ===== */}
      <View style={styles.brandBox}>
        <Ionicons name="medkit" size={50} color="white" />
        <Text style={styles.hospitalName}>ABC Hospital</Text>
        <Text style={styles.tagline}>
          Care • Trust • Advanced Treatment
        </Text>
      </View>

      {/* ===== LOGIN CARD ===== */}
      <View style={styles.card}>
        <Text style={styles.title}>Patient Login</Text>

        <Text style={styles.label}>Title</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={title}
            onValueChange={(itemValue) => setTitle(String(itemValue))}
          >
            <Picker.Item label="Mr" value="Mr" />
            <Picker.Item label="Mrs" value="Mrs" />
            <Picker.Item label="Miss" value="Miss" />
          </Picker>
        </View>

        <Text style={styles.label}>Patient Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={name}
          onChangeText={(text) => setName(String(text))}
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter 10-digit mobile number"
          value={mobile}
          onChangeText={(text) => setMobile(String(text))}
          keyboardType="phone-pad"
          maxLength={10}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Ionicons name="log-in-outline" size={20} color="white" />
          <Text style={styles.buttonText}> Login</Text>
        </TouchableOpacity>
      </View>

      {/* ===== FOOTER AD ===== */}
      <Text style={styles.footer}>
        24x7 Emergency | Experienced Doctors | Trusted Care
      </Text>
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    justifyContent: "center",
    padding: 20,
  },

  /* BRANDING */
  brandBox: {
    backgroundColor: "#2563eb",
    borderRadius: 16,
    paddingVertical: 25,
    alignItems: "center",
    marginBottom: 25,
    elevation: 5,
  },
  hospitalName: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 10,
  },
  tagline: {
    color: "#e0e7ff",
    fontSize: 14,
    marginTop: 4,
  },

  /* LOGIN CARD */
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#111",
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: "#444",
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#f9fafb",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 15,
    backgroundColor: "#f9fafb",
    fontSize: 15,
  },

  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  /* FOOTER */
  footer: {
    textAlign: "center",
    fontSize: 13,
    color: "#666",
    marginTop: 20,
  },
});
