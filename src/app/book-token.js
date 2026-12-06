
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import Colors from "../constants/colors";

export default function BookTokenScreen() {
  const router = useRouter();
  const { clinicName } = useLocalSearchParams();

  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Book Your Token</Text>
      <Text style={styles.subtitle}>
        Enter your details for your clinic visit
      </Text>

      <View style={styles.clinicCard}>
        <Text style={styles.clinicLabel}>Selected Clinic</Text>
        <Text style={styles.clinicName}>
          {clinicName || "Selected Clinic"}
        </Text>
      </View>

      <View style={styles.form}>
        <CustomInput
          label="Patient Name"
          placeholder="Enter patient name"
          value={patientName}
          onChangeText={setPatientName}
        />

        <CustomInput
          label="Phone Number"
          placeholder="Enter phone number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <CustomInput
          label="Reason for Visit"
          placeholder="Briefly describe your problem"
          value={reason}
          onChangeText={setReason}
        />

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Appointment Information</Text>
          <Text style={styles.infoText}>Visit Type: General Consultation</Text>
          <Text style={styles.infoText}>Booking: Clinic Token</Text>
          <Text style={styles.infoText}>Status: Not Booked Yet</Text>
        </View>

        <CustomButton
          title="Confirm Booking"
          onPress={() =>
            Alert.alert(
              "Static UI",
              "Actual token booking will be implemented later."
            )
          }
        />

        <View style={styles.backButton}>
          <CustomButton
            title="Back to Clinics"
            backgroundColor={Colors.secondary}
            onPress={() => router.back()}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.background,
    padding: 24,
    paddingTop: 55,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },
  clinicCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 25,
  },
  clinicLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 7,
  },
  clinicName: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.primary,
  },
  form: {
    width: "100%",
  },
  infoCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 22,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 7,
  },
  backButton: {
    marginTop: 14,
  },
});
