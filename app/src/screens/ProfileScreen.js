// app/src/screens/ProfileScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useAuth } from "../context/AuthContext.js";
import { useNavigation } from "@react-navigation/native";

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const navigation = useNavigation();

  const handleLogout = () => {
    logout();
    navigation.navigate("Monitoring");
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>
          Kamu belum login. Silakan login dulu di tab Login.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Profil</Text>

        <View style={styles.row}>
          <Text style={styles.label}>User ID</Text>
          <Text style={styles.value}>{user.id}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fb",
    padding: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111827",
  },
  row: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    color: "#111827",
  },
  logoutButton: {
    marginTop: 24,
    backgroundColor: "#ef4444",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  infoText: {
    marginTop: 40,
    textAlign: "center",
    color: "#4b5563",
    paddingHorizontal: 24,
  },
});
