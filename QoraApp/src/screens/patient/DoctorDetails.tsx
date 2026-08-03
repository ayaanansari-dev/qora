import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { getDoctorById } from "../../api/doctor.api";
import { styles } from "../../constants/styles";
import { colors } from "../../constants/colors";

export default function DoctorDetails({ route, navigation }: any) {

  const { doctorId } = route.params;

  const [doctor, setDoctor] = useState<any>(null);

  useEffect(() => {
    loadDoctor();
  }, []);

  const loadDoctor = async () => {
    try {
      const response = await getDoctorById(doctorId);
      console.log("Doctor Details:", response.data.data);
      setDoctor(response.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!doctor) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >

      <View style={styles.card}>
        <Text style={styles.title}>
          {doctor.name}
        </Text>

        <Text>
          {doctor.specialization}
        </Text>

        <Text>
          {doctor.phone}
        </Text>

        <Text>
          {doctor.experience} Years
        </Text>
      </View>
<Text
    style={{
        fontSize: 20,
        fontWeight: "700",
        marginVertical: 15,
        color: colors.text,
    }}
>
    Available Slots
</Text>

<FlatList
    data={doctor.AvailabilitySlots}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
        <View style={styles.card}>

            <Text>
                {item.date}
            </Text>

            <Text>
                {item.startTime} - {item.endTime}
            </Text>

            <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                    navigation.navigate(
                        "BookAppointment",
                        {
                            slotId: item.id,
                            doctorId,
                        }
                    )
                }
            >
                <Text style={styles.buttonText}>
                    Book Appointment
                </Text>
            </TouchableOpacity>

        </View>
    )}
/>
    </SafeAreaView>
  );
}