import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  useColorScheme,
} from "react-native";

import { AuthContext } from "../../context/AuthContext";
import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";

export default function PatientDashboard({ navigation }: any) {
  const { logout } = useContext(AuthContext);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Text
        style={[
          styles.dashboardTitle,
          {
            color: colors.text,
          },
        ]}
      >
        👋 Welcome
      </Text>

      <Text
        style={[
          styles.dashboardSubtitle,
          {
            color: colors.subText,
          },
        ]}
      >
        Manage your healthcare easily.
      </Text>

      <TouchableOpacity
        style={styles.dashboardCard}
        onPress={() => navigation.navigate("SearchDoctors")}
      >
        <Text style={styles.dashboardCardTitle}>
          🔍 Search Doctors
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dashboardCard}
        onPress={() => navigation.navigate("MyAppointments")}
      >
        <Text style={styles.dashboardCardTitle}>
          📅 My Appointments
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dashboardCard}
        onPress={() => navigation.navigate("PatientProfile")}
      >
        <Text style={styles.dashboardCardTitle}>
          👤 My Profile
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dashboardLogout}
        onPress={logout}
      >
        <Text style={styles.dashboardLogoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}