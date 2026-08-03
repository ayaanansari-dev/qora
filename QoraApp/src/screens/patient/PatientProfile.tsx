import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from "react-native";

import {
  getPatientProfile,
  updatePatientProfile,
} from "../../api/patient.api";

import { colors } from "../../constants/colors";
import { styles } from "../../constants/styles";

interface Patient {
  name: string;
  email: string;
  phone: string;
}

export default function PatientProfile() {
  const [profile, setProfile] = useState<Patient | null>(null);

  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await getPatientProfile();

      setProfile(response.data.data);

      setName(response.data.data.name);
      setPhone(response.data.data.phone || "");
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await updatePatientProfile({
        name,
        phone,
      });

      Alert.alert(
        "Success",
        "Profile updated successfully."
      );

      setShowModal(false);

      loadProfile();
    } catch (err: any) {
      Alert.alert(
        "Error",
        err?.response?.data?.message ||
          "Unable to update profile."
      );
    }
  };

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
        Patient Profile
      </Text>

      {profile && (
        <View style={styles.card}>
          <Text
            style={{
              fontSize: 18,
              color: colors.subText,
              marginBottom: 10,
            }}
          >
            👤 {profile.name}
          </Text>

          <Text
            style={{
              color: colors.subText,
              marginBottom: 8,
            }}
          >
            📧 {profile.email}
          </Text>

          <Text
            style={{
              color: colors.subText,
            }}
          >
            📞 {profile.phone}
          </Text>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              {
                marginTop: 20,
              },
            ]}
            onPress={() => setShowModal(true)}
          >
            <Text style={styles.buttonText}>
              Edit Profile
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        visible={showModal}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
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
              style={styles.modalInput}
              placeholder="Name"
              value={name}
              onChangeText={setName}
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Phone"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() =>
                  setShowModal(false)
                }
              >
                <Text style={styles.modalButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={handleUpdate}
              >
                <Text style={styles.modalButtonText}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}