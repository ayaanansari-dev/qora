import React, { useEffect } from "react";
import { View, Text, StyleSheet, FlatList, SafeAreaView, ActivityIndicator } from "react-native";
import { getAppointments } from "../../api/appointment.api";
import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";

interface Appointment {
  id: number;
  status: string;

  Patient: {
    id: number;
    name: string;
    email: string;
    phone: string;
  };

  AvailabilitySlot: {
    date: string;
    startTime: string;
    endTime: string;
  };
}

export default function DoctorAppointments() {
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
const [page, setPage] = React.useState(1);
const [loading, setLoading] = React.useState(false);
const [loadingMore, setLoadingMore] = React.useState(false);
const [hasMore, setHasMore] = React.useState(true);
const [totalPages, setTotalPages] = React.useState(1);

const LIMIT = 10;
const fetchAppointments = async (pageNumber = 1) => {
  try {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    const response = await getAppointments(pageNumber, 10);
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
      setAppointments(prev => [...prev, ...appointments]);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
    setLoadingMore(false);
  }
};

const loadMore = () => {
  if (loadingMore) return;

  if (page >= totalPages) return;

  fetchAppointments(page + 1);
};
const onRefresh = () => {
  setPage(1);
  setHasMore(true);
  fetchAppointments(1);
};
  useEffect(() => {
    fetchAppointments(1);
  }, []);
const renderItem = ({ item }: { item: Appointment }) => (
  <View
    style={[
      styles.card,
      {
        backgroundColor: colors.card,
        borderColor: colors.border,
      },
    ]}
  >
    <View style={styles.rowBetween}>
      <Text
        style={[
          styles.date,
          {
            color: colors.text,
          },
        ]}
      >
        📅 {item.AvailabilitySlot.date}
      </Text>

      <Text
        style={[
          styles.time,
          {
            color: colors.subText,
          },
        ]}
      >
        🕒 {item.AvailabilitySlot.startTime.substring(0, 5)} -{" "}
        {item.AvailabilitySlot.endTime.substring(0, 5)}
      </Text>
    </View>

    <Text
      style={[
        styles.subText,
        {
          color: colors.subText,
        },
      ]}
    >
      👤 Patient: {item.Patient.name}
    </Text>

    <Text
      style={[
        styles.subText,
        {
          color:
            item.status === "BOOKED"
              ? "#16A34A"
              : "#DC2626",
          fontWeight: "600",
          marginTop: 6,
        },
      ]}
    >
      Status: {item.status}
    </Text>
  </View>
);
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.title,
            {
              color: colors.text,
            },
          ]}
        >
          Appointments
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colors.subText,
            },
          ]}
        >
          Manage your appointments
        </Text>
      </View>
      {!loading ?(
        <FlatList
          data={appointments}
  renderItem={renderItem}
  keyExtractor={(item) => item.id.toString()}
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
  refreshing={loading}
  onRefresh={onRefresh}
  ListFooterComponent={
  loadingMore ? (
    <ActivityIndicator
      size="small"
      color="#2563EB"
      style={{ marginVertical: 20 }}
    />
  ) : null
}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text
              style={{
                fontSize: 18,
                color: colors.subText,
              }}
            >
              No Appointments Found
            </Text>
          </View>
        )}
      />):(
        <View style={styles.empty}>
          <ActivityIndicator size="large" />
        </View>
      )}
    </SafeAreaView>
  );
}

