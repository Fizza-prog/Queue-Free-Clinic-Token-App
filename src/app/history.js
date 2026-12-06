
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../constants/colors";
import CustomButton from "../components/CustomButton";

const history = [
  {
    id: "1",
    clinic: "City Care Clinic",
    token: "A-018",
    date: "20 November 2026",
    doctor: "General Physician",
    status: "Completed",
  },
  {
    id: "2",
    clinic: "Health Plus Clinic",
    token: "B-012",
    date: "15 November 2026",
    doctor: "Family Medicine",
    status: "Completed",
  },
  {
    id: "3",
    clinic: "Al-Shifa Medical Center",
    token: "C-009",
    date: "10 November 2026",
    doctor: "General Physician",
    status: "Cancelled",
  },
];

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Appointment History</Text>
        <Text style={styles.subtitle}>
          View your previous clinic visits
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>03</Text>
        <Text style={styles.summaryLabel}>
          Total Previous Appointments
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Previous Visits</Text>

      <View style={styles.list}>
        {history.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.clinicName}>{item.clinic}</Text>

              <View
                style={[
                  styles.statusBadge,
                  item.status === "Completed"
                    ? styles.completed
                    : styles.cancelled,
                ]}
              >
                <Text style={styles.statusText}>
                  {item.status}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.detail}>
              Token Number: <Text style={styles.value}>{item.token}</Text>
            </Text>

            <Text style={styles.detail}>
              Doctor: <Text style={styles.value}>{item.doctor}</Text>
            </Text>

            <Text style={styles.detail}>
              Visit Date: <Text style={styles.value}>{item.date}</Text>
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <CustomButton
          title="Find Clinics"
          onPress={() => router.push("/clinics")}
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
    fontSize: 26,
    fontWeight: "bold",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  summaryCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.primary,
    padding: 20,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 28,
  },
  summaryNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.white,
  },
  summaryLabel: {
    fontSize: 13,
    color: Colors.white,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text,
    marginHorizontal: 20,
    marginBottom: 14,
  },
  list: {
    paddingHorizontal: 18,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 13,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clinicName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.text,
    marginRight: 8,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  completed: {
    backgroundColor: "#DCFCE7",
  },
  cancelled: {
    backgroundColor: "#FEE2E2",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 14,
  },
  detail: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 9,
  },
  value: {
    color: Colors.text,
    fontWeight: "600",
  },
  actions: {
    padding: 20,
    marginBottom: 25,
  },
  spacing: {
    marginTop: 12,
  },
});
