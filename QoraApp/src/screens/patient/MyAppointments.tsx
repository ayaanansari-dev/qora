import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
 Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";

import {
  getPatientAppointments,
  cancelAppointment,
} from "../../api/appointment.api";

import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";

interface Appointment {
  id: number;
  status: string;

  Doctor: {
    id: number;
    name: string;
    specialization: string;
  };

  AvailabilitySlot: {
    date: string;
    startTime: string;
    endTime: string;
  };
}

const LIMIT = 10;

export default function MyAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAppointments = async (pageNumber = 1) => {
    try {
      if (pageNumber === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const response = await getPatientAppointments(
        pageNumber,
        LIMIT
      );
console.log(JSON.stringify(response.data, null, 2));
      const {
        appointments,
        page,
        totalPages,
      } = response.data.data;

      setPage(page);
      setTotalPages(totalPages);

      if (pageNumber === 1) {
        setAppointments(appointments);
      } else {
        setAppointments((prev) => [
          ...prev,
          ...appointments,
        ]);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const loadMore = () => {
    if (loadingMore) return;

    if (page >= totalPages) return;

    fetchAppointments(page + 1);
  };

  const handleCancel = async (id: number) => {
    Alert.alert(
      "Cancel Appointment",
      "Are you sure?",
      [
        {
          text: "No",
        },
        {
          text: "Yes",
          onPress: async () => {
            try {
              await cancelAppointment(id);

              Alert.alert(
                "Success",
                "Appointment cancelled."
              );

              fetchAppointments(1);
            } catch (err: any) {
              Alert.alert(
                "Error",
                err?.response?.data?.message ||
                  "Unable to cancel appointment."
              );
            }
          },
        },
      ]
    );
  };

  const renderItem = ({
    item,
  }: {
    item: Appointment;
  }) => (
    <View style={styles.card}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: colors.text,
        }}
      >
        👨‍⚕️ {item.Doctor.name}
      </Text>

      <Text
        style={{
          color: colors.subText,
          marginTop: 5,
        }}
      >
        🩺 {item.Doctor.specialization}
      </Text>

      <Text
        style={{
          color: colors.subText,
          marginTop: 5,
        }}
      >
        📅 {item.AvailabilitySlot.date}
      </Text>

      <Text
        style={{
          color: colors.subText,
          marginTop: 5,
        }}
      >
        🕒 {item.AvailabilitySlot.startTime.substring(0, 5)} -{" "}
        {item.AvailabilitySlot.endTime.substring(0, 5)}
      </Text>

      <Text
        style={{
          marginTop: 8,
          fontWeight: "700",
          color:
            item.status === "BOOKED"
              ? "#16A34A"
              : "#DC2626",
        }}
      >
        {item.status}
      </Text>

      {item.status === "BOOKED" && (
        <TouchableOpacity
          style={[
            styles.secondaryButton,
            {
              marginTop: 15,
            },
          ]}
          onPress={() =>
            handleCancel(item.id)
          }
        >
          <Text style={styles.buttonText}>
            Cancel Appointment
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor:
            colors.background,
        },
      ]}
    >
      <FlatList
        data={appointments}
        renderItem={renderItem}
        keyExtractor={(item) =>
          item.id.toString()
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshing={loading}
        onRefresh={() =>
          fetchAppointments(1)
        }
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator />
          ) : null
        }
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text
              style={{
                color: colors.subText,
              }}
            >
              No appointments found.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}