import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";

import { AuthContext } from "../../context/AuthContext";
import { styles } from "../../constants/styles";

export default function DoctorDashboard({ navigation }: any) {
  const { logout } = useContext(AuthContext);

  const isDark = useColorScheme() === "dark";

  const colors = {
    bg: isDark ? "#121212" : "#F8FAFC",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#111827",
    primary: "#2563EB",
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
        },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        👋 Welcome Doctor
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Profile")}
      >
        <Text style={styles.cardText}>👤 My Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Availability")}
      >
        <Text style={styles.cardText}>📅 Manage Availability</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Appointments")}
      >
        <Text style={styles.cardText}>📋 My Appointments</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.logout,
          {
            backgroundColor: colors.primary,
          },
        ]}
        onPress={logout}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

