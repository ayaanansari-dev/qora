import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DoctorDashboard from "../screens/doctor/DoctorDashboard";
import DoctorProfile from "../screens/doctor/DoctorProfile";
import AvailabilityScreen from "../screens/doctor/AvailabilityScreen";
import DoctorAppointments from "../screens/doctor/DoctorAppointments";

const Stack = createNativeStackNavigator();

export default function DoctorNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Dashboard"
        component={DoctorDashboard}
      />

      <Stack.Screen
        name="Profile"
        component={DoctorProfile}
      />

      <Stack.Screen
        name="Availability"
        component={AvailabilityScreen}
      />

      <Stack.Screen
        name="Appointments"
        component={DoctorAppointments}
      />
    </Stack.Navigator>
  );
}