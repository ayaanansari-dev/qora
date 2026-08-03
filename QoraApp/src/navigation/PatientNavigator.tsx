import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PatientDashboard from "../screens/patient/PatientDashboard";
import SearchDoctors from "../screens/patient/SearchDoctors";
import DoctorDetails from "../screens/patient/DoctorDetails";
import BookAppointment from "../screens/patient/BookAppointment";
import MyAppointments from "../screens/patient/MyAppointments";
import PatientProfile from "../screens/patient/PatientProfile";

const Stack = createNativeStackNavigator();

export default function PatientNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{}}
    >
      <Stack.Screen
        name="Dashboard"
        component={PatientDashboard}
        options={{
          title: "Patient Dashboard",
        }}
      />

      <Stack.Screen
        name="SearchDoctors"
        component={SearchDoctors}
        options={{
          title: "Search Doctors",
        }}
      />

      <Stack.Screen
        name="DoctorDetails"
        component={DoctorDetails}
        options={{
          title: "Doctor Details",
        }}
      />

      <Stack.Screen
        name="BookAppointment"
        component={BookAppointment}
        options={{
          title: "Book Appointment",
        }}
      />

      <Stack.Screen
        name="MyAppointments"
        component={MyAppointments}
        options={{
          title: "My Appointments",
        }}
      />

      <Stack.Screen
        name="PatientProfile"
        component={PatientProfile}
        options={{
          title: "My Profile",
        }}
      />
    </Stack.Navigator>
  );
}