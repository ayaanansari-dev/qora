import React, { useEffect } from "react";
import {
    ActivityIndicator,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";
import { searchDoctors } from "../../api/doctor.api";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { SPECIALIZATIONS } from "../../constants/specialization";
import {
  FlatList,
} from "react-native";
interface Doctor {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  experience: number;
}
export default function SearchDoctors({ navigation }: { navigation: any }) {
    const [name, setName] = React.useState("");
const [specialization, setSpecialization] = React.useState("");
const [availableDate, setAvailableDate] = React.useState("");

const [page, setPage] = React.useState(1);
const [totalPages, setTotalPages] = React.useState(1);

const [doctors, setDoctors] = React.useState<Doctor[]>([]);
const [loading, setLoading] = React.useState(false);
const [showDatePicker, setShowDatePicker] = React.useState(false);
const LIMIT = 10;

const [loadingMore, setLoadingMore] = React.useState(false);
const formatDate = (date: Date) => {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const fetchDoctors = async (pageNumber = 1) => {
  try {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    const response = await searchDoctors(
      pageNumber,
      LIMIT,
      name,
      specialization,
      availableDate
    );

    const {
      doctors,
      page,
      totalPages,
    } = response.data.data;

    setPage(page);
    setTotalPages(totalPages);

    if (pageNumber === 1) {
      setDoctors(doctors);
    } else {
      setDoctors(prev => [...prev, ...doctors]);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
    setLoadingMore(false);
  }
};
useEffect(() => {
    fetchDoctors(1);
}, [name, specialization]);
const loadMore = () => {
  if (loadingMore) return;

  if (page >= totalPages) return;

  fetchDoctors(page + 1);
};
const onRefresh = () => {
  fetchDoctors(1);
};
const renderItem = ({ item }: { item: Doctor }) => (
  <View style={styles.card}>
    <Text
      style={{
        fontSize: 18,
        fontWeight: "700",
        color: colors.text,
      }}
    >
      👨‍⚕️ {item.name}
    </Text>

    <Text
      style={{
        marginTop: 6,
        color: colors.subText,
      }}
    >
      🩺 {item.specialization}
    </Text>

    <Text
      style={{
        marginTop: 4,
        color: colors.subText,
      }}
    >
      📞 {item.phone}
    </Text>

    <Text
      style={{
        marginTop: 4,
        color: colors.subText,
      }}
    >
      ⭐ {item.experience} Years Experience
    </Text>

    <TouchableOpacity
      style={[
        styles.primaryButton,
        {
          marginTop: 15,
        },
      ]}
      onPress={() =>
        navigation.navigate("DoctorDetails", {
          doctorId: item.id,
        })
      }
    >
      <Text style={styles.buttonText}>
        View Details
      </Text>
    </TouchableOpacity>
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
      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Search Doctors
      </Text>
      <View style={{ padding: 20 }}>

  <TextInput
    placeholder="Search by doctor name"
    value={name}
    onChangeText={setName}
    style={[styles.modalInput, { color: colors.subText }]}
  />

  <View style={styles.pickerContainer}>
    <Picker
      selectedValue={specialization}
      onValueChange={setSpecialization}
    >
      <Picker.Item
        label="All Specializations"
        value=""
      />

      {SPECIALIZATIONS.filter(item => item !== "").map(item => (
        <Picker.Item
          key={item}
          label={item}
          value={item}
        />
      ))}
    </Picker>
  </View>

  <TouchableOpacity
    style={styles.inputBox}
    onPress={() => setShowDatePicker(true)}
  >
    <Text style={{ color: availableDate ? colors.text : colors.subText }}>
      {availableDate || "Select Available Date"}
    </Text>
  </TouchableOpacity>

<TouchableOpacity
  style={styles.primaryButton}
  onPress={() => fetchDoctors(1)}
>
  <Text style={styles.buttonText}>Search</Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => {
    setName("");
    setSpecialization("");
    setAvailableDate("");
    fetchDoctors(1);
  }}
>
  <Text style={styles.buttonText}>Reset Filters</Text>
</TouchableOpacity>

</View>
<FlatList
    data={doctors}
    keyExtractor={(item) => item.id.toString()}
    renderItem={renderItem}

    onEndReached={loadMore}
    onEndReachedThreshold={0.5}

    refreshing={loading}
onRefresh={onRefresh}

    ListFooterComponent={
        loadingMore ? (
            <ActivityIndicator
                size="large"
                color="#2563EB"
                style={{ marginVertical: 20 }}
            />
        ) : null
    }
/>
{
  showDatePicker && (
    <DateTimePicker
      value={new Date()}
      mode="date"
      style={{ width: "100%" }}
      textColor={colors.text}
      minimumDate={new Date()}
      onChange={(event, value) => {
        setShowDatePicker(false);

        if (event.type === "set" && value) {
          setAvailableDate(formatDate(value));
        }
      }}
    />
  )
}
    </SafeAreaView>
  );
}