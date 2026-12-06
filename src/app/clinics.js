
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../constants/colors";
import CustomButton from "../components/CustomButton";

const clinics = [
  {
    id: "1",
    name: "City Care Clinic",
    specialty: "General Physician",
    address: "Main Boulevard, Lahore",
    wait: "15 minutes",
  },
  {
    id: "2",
    name: "Health Plus Clinic",
    specialty: "Family Medicine",
    address: "Johar Town, Lahore",
    wait: "25 minutes",
  },
  {
    id: "3",
    name: "Al-Shifa Medical Center",
    specialty: "General & Specialist Care",
    address: "Model Town, Lahore",
    wait: "10 minutes",
  },
];

export default function ClinicsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Find a Clinic</Text>
        <Text style={styles.subtitle}>
          Choose a clinic to book your token
        </Text>
      </View>

      <View style={styles.list}>
        {clinics.map((clinic) => (
          <View key={clinic.id} style={styles.card}>
            <Text style={styles.clinicName}>{clinic.name}</Text>

            <Text style={styles.specialty}>
              {clinic.specialty}
            </Text>

            <Text style={styles.address}>
              {clinic.address}
            </Text>

            <View style={styles.waitContainer}>
              <Text style={styles.waitLabel}>Estimated wait</Text>
              <Text style={styles.waitTime}>{clinic.wait}</Text>
            </View>

            <CustomButton
              title="Book Token"
              onPress={() =>
                router.push({
                  pathname: "/book-token",
                  params: {
                    clinicId: clinic.id,
                    clinicName: clinic.name,
                  },
                })
              }
            />
          </View>
        ))}
      </View>

      <Text
        style={styles.back}
        onPress={() => router.replace("/")}
      >
        Back to Home
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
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
  },
  list: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  clinicName: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.text,
  },
  specialty: {
    fontSize: 14,
    color: Colors.primary,
    marginTop: 7,
  },
  address: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 8,
    marginBottom: 16,
  },
  waitContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  waitLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  waitTime: {
    color: Colors.success,
    fontWeight: "bold",
    fontSize: 13,
  },
  back: {
    textAlign: "center",
    color: Colors.primary,
    marginVertical: 25,
    fontWeight: "600",
  },
});
