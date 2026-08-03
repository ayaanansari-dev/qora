import React, { useState } from "react";
import {
  Alert,
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { doctorLogin, patientLogin } from "../../api/auth.api";

const LoginScreen = () => {
  const scheme = useColorScheme();

  const isDark = scheme === "dark";

  const colors = {
    background: isDark ? "#121212" : "#F7F7F7",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#111827",
    border: isDark ? "#3A3A3A" : "#D1D5DB",
    placeholder: isDark ? "#9CA3AF" : "#6B7280",
    primary: "#2563EB",
  };
const { setToken, setRole } = useContext(AuthContext);

const [role, setSelectedRole] = useState<"doctor" | "patient">("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Validation", "Email and Password are required.");
    }

    try {
      setLoading(true);

      const response =
        role === "doctor"
          ? await doctorLogin({ email, password })
          : await patientLogin({ email, password });

      const token = response.data.data.token;

      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("role", role);

setToken(token);
setRole(role);

      console.log(response.data);

      // Navigation will be added next
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error?.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
          },
        ]}
      >
        <Text
          style={[
            styles.title,
            {
              color: colors.primary,
            },
          ]}
        >
          QORA
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colors.text,
            },
          ]}
        >
          Login to continue
        </Text>

        <View style={styles.roleContainer}>
          <TouchableOpacity
            style={[
              styles.roleButton,
              role === "patient" && styles.activeRole,
            ]}
            onPress={() => setSelectedRole("patient")}
          >
            <Text style={styles.roleText}>Patient</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.roleButton,
              role === "doctor" && styles.activeRole,
            ]}
            onPress={() => setSelectedRole("doctor")}
          >
            <Text style={styles.roleText}>Doctor</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          placeholder="Email"
          placeholderTextColor={colors.placeholder}
          style={[
            styles.input,
            {
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor={colors.placeholder}
          style={[
            styles.input,
            {
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.loginButton}
          disabled={loading}
          onPress={handleLogin}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.loginText}>Login</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  card: {
    padding: 24,
    borderRadius: 20,
    elevation: 5,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
  },

  roleContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  roleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#CBD5E1",
    marginHorizontal: 4,
  },

  activeRole: {
    backgroundColor: "#2563EB",
  },

  roleText: {
    textAlign: "center",
    color: "#FFFFFF",
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 15,
  },

  loginButton: {
    backgroundColor: "#2563EB",
    borderRadius: 10,
    height: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  loginText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});