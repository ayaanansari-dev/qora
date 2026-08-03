import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { getDoctorProfile, updateDoctorProfile } from "../../api/doctor.api";
import { styles } from "../../constants/styles";
import { SPECIALIZATIONS } from "../../constants/specialization";

interface DoctorProfileData {
  name: string;
  email: string;
  specialization: string;
}

export default function DoctorProfile() {
  const [showModal, setShowModal] = React.useState(false);

const [name, setName] = React.useState("");
const [phone, setPhone] = React.useState("");
const [experience, setExperience] = React.useState("");
const [specialization, setSpecialization] = React.useState("");
  const [profile, setProfile] = React.useState<DoctorProfileData | null>(null);
  const fetchProfile = async () => {
      try {
        const response = await getDoctorProfile();
        setProfile(response.data.data);

setName(response.data.data.name);
setPhone(response.data.data.phone || "");
setExperience(String(response.data.data.experience || ""));
setSpecialization(response.data.data.specialization);
        console.log("Doctor Profile:", response.data);
      } catch (error:any) {
        console.log(error.response?.status);
  console.log(error.response?.data);
  console.log(error.config?.url);
        console.error("Error fetching doctor profile:", error);
      }
    };
  useEffect(() => {
    
    fetchProfile();
  }, []);
  const handleUpdate = async () => {
    try {
        await updateDoctorProfile({
            name,
            phone,
            experience: Number(experience),
            specialization,
        });

        const response = await getDoctorProfile();

        setProfile(response.data.data);

        setShowModal(false);

        Alert.alert(
            "Success",
            "Profile updated successfully."
        );
        fetchProfile();
    } catch (err: any) {
        Alert.alert(
            "Error",
            err?.response?.data?.message || "Something went wrong."
        );
    }
};
  const isDark = useColorScheme() === "dark";

  const colors = {
    bg: isDark ? "#121212" : "#F8FAFC",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#111827",
    primary: "#2563EB",
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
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
      👤 Doctor Profile
    </Text>
    {profile ? (
      <View style={styles.card}>
        <TouchableOpacity
    style={styles.editButton}
    onPress={() => setShowModal(true)}
>
    <Text style={styles.editButtonText}>
        Edit Profile
    </Text>
</TouchableOpacity>
        <Text style={styles.cardText}>Name: {profile.name}</Text>
        <Text style={styles.cardText}>Email: {profile.email}</Text>
        <Text style={styles.cardText}>Specialization: {profile.specialization}</Text>
      </View>
    ) : (
      <ActivityIndicator size="large" />
    )}

    <Modal
    visible={showModal}
    animationType="slide"
    transparent
>
    <View style={styles.modalOverlay}>
        <View
            style={[
                styles.modalContainer,
                {
                    backgroundColor: colors.card,
                },
            ]}
        >
            <Text
                style={[
                    styles.modalTitle,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Update Profile
            </Text>

            <TextInput
                value={name}
                onChangeText={setName}
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="Name"
            />

            <TextInput
                value={phone}
                onChangeText={setPhone}
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="Phone"
                keyboardType="phone-pad"
            />

            <TextInput
                value={experience}
                onChangeText={setExperience}
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="Experience"
                keyboardType="numeric"
            />

           <View
  style={[
    styles.pickerContainer,
    {
      borderColor: "#CBD5E1",
      backgroundColor: colors.card,
    },
  ]}
>
  <Picker
    selectedValue={specialization}
    onValueChange={(value) => setSpecialization(value)}
    dropdownIconColor={colors.text}
    style={{
      color: colors.text,
    }}
  >
    {SPECIALIZATIONS.map((item) => (
      <Picker.Item
        key={item}
        label={item}
        value={item}
      />
    ))}
  </Picker>
</View>

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}
            >
                <TouchableOpacity
                    style={styles.modalCancelButton}
                    onPress={() => setShowModal(false)}
                >
                    <Text
                        style={styles.modalButtonText}
                    >
                        Cancel
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.modalSaveButton}
                    onPress={handleUpdate}
                >
                    <Text
                        style={styles.modalButtonText}
                    >
                        Save
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>
</Modal>
    </View>
  );
}

