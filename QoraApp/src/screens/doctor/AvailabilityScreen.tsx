import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useColorScheme,
  Modal,
  ActivityIndicator,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { createSlot, getSlots, updateSlot, deleteSlot} from "../../api/availability.api";
import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";
export default function AvailabilityScreen() {
    const [showModal, setShowModal] = React.useState(false);

const [date, setDate] = React.useState(new Date());
const [startTime, setStartTime] = React.useState(new Date());
const [endTime, setEndTime] = React.useState(new Date());
const [loading, setLoading] = React.useState(false);
const [showDatePicker, setShowDatePicker] = React.useState(false);
const [showStartPicker, setShowStartPicker] = React.useState(false);
const [showEndPicker, setShowEndPicker] = React.useState(false);
const [isEditMode, setIsEditMode] = React.useState(false);
const [editSlotId, setEditSlotId] = React.useState<string | null>(null);

const LIMIT = 10;

const [page, setPage] = React.useState(1);
const [totalPages, setTotalPages] = React.useState(1);
const [loadingMore, setLoadingMore] = React.useState(false);
  

  const [slots, setSlots] = React.useState<any[]>([]);
 const fetchSlots = async (pageNumber = 1) => {
  try {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    const response = await getSlots(pageNumber, LIMIT);

    const {
      slots,
      page,
      totalPages,
    } = response.data.data;

    setPage(page);
    setTotalPages(totalPages);

    if (pageNumber === 1) {
      setSlots(slots);
    } else {
      setSlots(prev => [...prev, ...slots]);
    }
  } catch (error) {
    console.error("Error fetching slots:", error);
  } finally {
    setLoading(false);
    setLoadingMore(false);
  }
};
  useEffect(() => {
    fetchSlots(1);
  }, []);
  const loadMore = () => {
  if (loadingMore) return;

  if (page >= totalPages) return;

  fetchSlots(page + 1);
};
const onRefresh = () => {
  fetchSlots(1);
};
  const formatTime = (date: Date) => {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  return `${hh}:${mm}:${ss}`;
};
  const onCreateSlot = (date: Date, startTime: Date, endTime: Date) => {
    setLoading(true);
    // Format the date and time to match your API requirements
    const formattedDate = `${date.getFullYear()}-${String(
  date.getMonth() + 1
).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const formattedStartTime = formatTime(startTime);
const formattedEndTime = formatTime(endTime);

    console.log("Saving Slot:", {
      date: formattedDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
    });
    const response = createSlot({
      date: formattedDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
    });
    response.then((res) => {
      console.log("Slot Created:", res.data);
      setPage(1);
fetchSlots(1);
    }).catch((err) => {
      console.error("Error creating slot:", err.response?.data || err.message);
    }).finally(() => {
      setLoading(false);
    });
    // Here you would typically call an API to save the slot
    // For now, we'll just close the modal and log the values
    setShowModal(false);
  };
  const onUpdateSlot = (id: string, data: { date: Date; startTime: Date; endTime: Date }) => {
    setLoading(true);
    const formattedDate = `${data.date.getFullYear()}-${String(
      data.date.getMonth() + 1
    ).padStart(2, "0")}-${String(data.date.getDate()).padStart(2, "0")}`;

    const formattedStartTime = formatTime(data.startTime);
    const formattedEndTime = formatTime(data.endTime);

    console.log("Updating Slot:", {
      id,
      date: formattedDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
    });
    const response = updateSlot(id, {
      date: formattedDate,
      startTime: formattedStartTime,
      endTime: formattedEndTime,
    });
    response.then((res) => {
      console.log("Slot Updated:", res.data);
      setPage(1);
fetchSlots(1); // Refresh the slots list after updating a slot
      // Optionally, you can refresh the slots list here
    }).catch((err) => {
      console.error("Error updating slot:", err.response?.data || err.message);
    }).finally(() => {
      setLoading(false);
    });
    // Here you would typically call an API to update the slot
    // For now, we'll just close the modal and log the values
    setShowModal(false);
  }

  const onDeleteSlot = (id: string) => {
    setLoading(true);
    console.log("Deleting Slot:", id);
    // Here you would typically call an API to delete the slot
    // For now, we'll just log the id
    const response = deleteSlot(id);
    response.then((res) => {
      console.log("Slot Deleted:", res.data);
      setPage(1);
fetchSlots(1); // Refresh the slots list after deleting a slot
    }).catch((err) => {
      console.error("Error deleting slot:", err.response?.data || err.message);
    }).finally(() => {
      setLoading(false);
    });
  };
  const renderItem = ({ item }: any) => (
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
          📅 {item.date}
        </Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: item.booked
                ? "#EF4444"
                : "#22C55E",
            },
          ]}
        >
          <Text style={styles.badgeText}>
            {item.booked ? "Booked" : "Available"}
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.time,
          {
            color: colors.subText,
          },
        ]}
      >
        🕒 {item.startTime} - {item.endTime}
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[
            styles.editBtn,
            {
              backgroundColor: colors.primary,
            },
          ]}
          onPress={() => {
            setDate(new Date(item.date));
            const [startHours, startMinutes] = item.startTime.split(":").map(Number);
            const [endHours, endMinutes] = item.endTime.split(":").map(Number);
            setStartTime(new Date(0, 0, 0, startHours, startMinutes));
            setEndTime(new Date(0, 0, 0, endHours, endMinutes));
            setShowModal(true);
            setIsEditMode(true);
            setEditSlotId(item.id);
          }}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.deleteBtn,
            {
              backgroundColor: colors.danger,
            },
          ]}
          onPress={() => {
            // Here you would typically call an API to delete the slot
            console.log("Deleting Slot:", item.id);
            // For now, we'll just log the id
            onDeleteSlot(item.id);
          }}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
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
          Availability Slots
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colors.subText,
            },
          ]}
        >
          Manage your available appointment timings
        </Text>
      </View>

     {!loading  ?(
        <FlatList
          data={slots}
  keyExtractor={(item) => item.id.toString()}
  renderItem={renderItem}
  contentContainerStyle={{
    paddingBottom: 100,
  }}
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
  refreshing={loading}
  onRefresh={onRefresh}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text
              style={{
                fontSize: 18,
                color: colors.subText,
              }}
            >
              No Slots Found
            </Text>
          </View>
        )}
      />):(
        <View style={styles.empty}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <TouchableOpacity
    style={[
        styles.fab,
        {
            backgroundColor: colors.primary,
        },
    ]}
    onPress={() => setShowModal(true)}
>
    <Text style={styles.fabText}>＋</Text>
</TouchableOpacity>

<Modal
    visible={showModal}
    animationType="slide"
    transparent
    onRequestClose={() => setShowModal(false)}
>
    <View
        style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
            padding: 20,
        }}
    >
        <View
            style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 20,
            }}
        >
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: colors.text,
                    marginBottom: 20,
                }}
            >
                {isEditMode ? "Edit Slot" : "Create Slot"}
            </Text>

            {/* Date */}

            <TouchableOpacity
                style={styles.inputBox}
                onPress={() => setShowDatePicker(true)}
            >
                <Text style={{ color: colors.text }}>
                    📅 {date.toDateString()}
                </Text>
            </TouchableOpacity>

            {/* Start */}

            <TouchableOpacity
                style={styles.inputBox}
                onPress={() => setShowStartPicker(true)}
            >
                <Text style={{ color: colors.text }}>
                    🕒 {startTime.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </Text>
            </TouchableOpacity>

            {/* End */}

            <TouchableOpacity
                style={styles.inputBox}
                onPress={() => setShowEndPicker(true)}
            >
                <Text style={{ color: colors.text }}>
                    🕒 {endTime.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </Text>
            </TouchableOpacity>

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 20,
                }}
            >
                <TouchableOpacity
                    style={styles.cancelBtn}
                    onPress={() => setShowModal(false)}
                >
                    <Text style={{ color: "#fff" }}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.saveBtn}
                    onPress={() => {
                      if (isEditMode) {
                        if (editSlotId) {
                          onUpdateSlot(editSlotId, { date, startTime, endTime });
                        } else {
                          // guard: no id to update
                          console.warn("Edit mode but no slot id available");
                        }
                      } else {
                        onCreateSlot(date, startTime, endTime);
                      }
                    }}
                >
                    <Text style={{ color: "#fff" }}>
                        Save
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>
</Modal>
{
    showDatePicker && (
        <DateTimePicker
            value={date}
            mode="date"
            minimumDate={new Date()}
            onChange={(event, value) => {
                setShowDatePicker(false);

                if (value) {
                    setDate(value);
                }
            }}
        />
    )
}
{
    showStartPicker && (
        <DateTimePicker
            value={startTime}
            mode="time"
            is24Hour
            onChange={(event, value) => {
                setShowStartPicker(false);

                if (value) {
                    setStartTime(value);
                }
            }}
        />
    )
}
{
    showEndPicker && (
        <DateTimePicker
            value={endTime}
            mode="time"
            is24Hour
            onChange={(event, value) => {
                setShowEndPicker(false);

                if (value) {
                    setEndTime(value);
                }
            }}
        />
    )
}
    </SafeAreaView>
  );
}

