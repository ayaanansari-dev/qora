import React, { useContext } from "react";
import { ActivityIndicator, View } from "react-native";

import { AuthContext } from "../context/AuthContext";

import AuthNavigator from "./AuthNavigator";
import DoctorNavigator from "./DoctorNavigator";
import PatientNavigator from "./PatientNavigator";

export default function AppNavigator() {
  const {
    token,
    role,
    loading,
  } = useContext(AuthContext);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!token) {
    return <AuthNavigator />;
  }

  return role === "doctor"
    ? <DoctorNavigator />
    : <PatientNavigator />;
}