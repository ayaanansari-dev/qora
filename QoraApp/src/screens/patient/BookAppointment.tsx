import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";

import { styles } from "../../constants/styles";
import { colors } from "../../constants/colors";
import { createAppointment } from "../../api/appointment.api";

export default function BookAppointment({
  navigation,
  route,
}: any) {
  const { doctorId, slotId } = route.params;

  const [loading, setLoading] = useState(false);

  const handleBookAppointment = async () => {
    try {
      setLoading(true);

      await createAppointment({
        availabilitySlotId: slotId,
      });

      Alert.alert(
        "Success",
        "Appointment booked successfully.",
        [
          {
            text: "OK",
            onPress: () =>
              navigation.replace("MyAppointments"),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert(
        "Booking Failed",
        err?.response?.data?.message ||
          "Unable to book appointment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          justifyContent: "center",
        },
      ]}
    >
      <View style={styles.card}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: colors.text,
            textAlign: "center",
          }}
        >
          Confirm Appointment
        </Text>

        <Text
          style={{
            marginTop: 20,
            fontSize: 16,
            color: colors.subText,
            textAlign: "center",
          }}
        >
          Do you want to book this appointment?
        </Text>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            {
              marginTop: 30,
            },
          ]}
          disabled={loading}
          onPress={handleBookAppointment}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Book Appointment
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryButton,
            {
              marginTop: 15,
            },
          ]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}