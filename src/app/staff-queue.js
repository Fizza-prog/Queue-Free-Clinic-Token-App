
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../constants/colors";
import CustomButton from "../components/CustomButton";

const patients = [
  {
    id: "1",
    token: "A-021",
    name: "Ali Ahmed",
    time: "09:00 AM",
    status: "Completed",
  },
  {
    id: "2",
    token: "A-022",
    name: "Sara Khan",
    time: "09:15 AM",
    status: "Completed",
  },
  {
    id: "3",
    token: "A-023",
    name: "Usman Tariq",
    time: "09:30 AM",
    status: "In Progress",
  },
  {
    id: "4",
    token: "A-024",
    name: "Ayesha Malik",
    time: "09:45 AM",
    status: "Waiting",
  },
  {
    id: "5",
    token: "A-025",
    name: "Hassan Raza",
    time: "10:00 AM",
    status: "Waiting",
  },
];

export default function StaffQueueScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Staff Queue</Text>
        <Text style={styles.subtitle}>City Care Clinic</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>05</Text>
          <Text style={styles.summaryLabel}>Total Tokens</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>02</Text>
          <Text style={styles.summaryLabel}>Waiting</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>02</Text>
          <Text style={styles.summaryLabel}>Completed</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Today's Patients</Text>

      <View style={styles.patientList}>
        {patients.map((patient) => (
          <View key={patient.id} style={styles.patientCard}>
            <View style={styles.patientInfo}>
              <Text style={styles.token}>{patient.token}</Text>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.time}>{patient.time}</Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                patient.status === "Completed"
                  ? styles.completed
                  : patient.status === "In Progress"
                  ? styles.inProgress
                  : styles.waiting,
              ]}
            >
              <Text style={styles.statusText}>
                {patient.status}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <CustomButton
          title="View History"
          onPress={() => router.push("/history")}
        />

        <View style={styles.spacing}>
          <CustomButton
            title="Back to Home"
            backgroundColor={Colors.secondary}
            onPress={() => router.replace("/")}
          />
        </View>
      </View>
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
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 7,
  },
  summary: {
    flexDirection: "row",
    paddingHorizontal: 15,
    gap: 10,
    marginBottom: 28,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.primary,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text,
    marginHorizontal: 20,
    marginBottom: 14,
  },
  patientList: {
    paddingHorizontal: 18,
  },
  patientCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  patientInfo: {
    flex: 1,
  },
  token: {
    color: Colors.primary,
    fontWeight: "bold",
    fontSize: 14,
  },
  patientName: {
    color: Colors.text,
    fontWeight: "600",
    fontSize: 15,
    marginTop: 5,
  },
  time: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  statusBadge: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  completed: {
    backgroundColor: "#DCFCE7",
  },
  inProgress: {
    backgroundColor: "#FEF3C7",
  },
  waiting: {
    backgroundColor: "#DBEAFE",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text,
  },
  actions: {
    padding: 20,
    marginBottom: 25,
  },
  spacing: {
    marginTop: 12,
  },
});
