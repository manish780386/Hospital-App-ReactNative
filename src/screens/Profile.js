import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Profile({ route, navigation }) {
  // ✅ SAFE DATA READ (no crash)
  const params = route?.params || {};

  const name = params.name || "Patient Name";
  const title = params.title || "Mr";
  const mobile = params.mobile || "0000000000";
  const hospital = params.hospital || "Your Hospital Name";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Profile</Text>

        <Ionicons name="person-circle" size={28} color="white" />
      </View>

      {/* ===== PROFILE CARD ===== */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={60} color="white" />
        </View>

        <Text style={styles.name}>
          {title}. {name}
        </Text>
        <Text style={styles.mobile}>{mobile}</Text>
      </View>

      {/* ===== DETAILS ===== */}
      <View style={styles.infoCard}>
        <InfoRow icon="person" label="Patient Name" value={`${title}. ${name}`} />
        <InfoRow icon="call" label="Mobile Number" value={mobile} />
        <InfoRow icon="medkit" label="Patient Type" value="General" />
        <InfoRow icon="location" label="Hospital" value={hospital} />
      </View>

      {/* ===== LOGOUT ===== */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace("Login")}
      >
        <Ionicons name="log-out-outline" size={20} color="white" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ===== SMALL ROW COMPONENT ===== */
function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color="#2563eb" />
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
  },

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

  profileCard: {
    backgroundColor: "white",
    alignItems: "center",
    paddingVertical: 25,
    margin: 15,
    borderRadius: 16,
    elevation: 4,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  mobile: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },

  infoCard: {
    backgroundColor: "white",
    marginHorizontal: 15,
    borderRadius: 14,
    padding: 15,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    color: "#777",
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },

  logoutBtn: {
    flexDirection: "row",
    backgroundColor: "#c62828",
    margin: 20,
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
});
