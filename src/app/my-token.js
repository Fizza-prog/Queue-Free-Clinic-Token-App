
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../constants/colors";
import CustomButton from "../components/CustomButton";

export default function MyTokenScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>My Token</Text>
      <Text style={styles.subtitle}>
        Track your clinic visit
      </Text>

      <View style={styles.tokenCard}>
        <Text style={styles.tokenLabel}>YOUR TOKEN NUMBER</Text>
        <Text style={styles.tokenNumber}>A-024</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Confirmed</Text>
        </View>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Appointment Details</Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Clinic</Text>
          <Text style={styles.value}>City Care Clinic</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Doctor</Text>
          <Text style={styles.value}>General Physician</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Queue Position</Text>
          <Text style={styles.value}>4th Patient</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Estimated Wait</Text>
          <Text style={styles.waitValue}>20 Minutes</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Appointment</Text>
          <Text style={styles.value}>Today</Text>
        </View>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Please Note</Text>
        <Text style={styles.noticeText}>
          Keep your token number ready when visiting the clinic.
          Waiting time is a sample estimate for this static screen.
        </Text>
      </View>

      <CustomButton
        title="Find More Clinics"
        onPress={() => router.push("/clinics")}
      />

      <View style={styles.backButton}>
        <CustomButton
          title="Back to Home"
          backgroundColor={Colors.secondary}
          onPress={() => router.replace("/")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.background,
    padding: 22,
    paddingTop: 55,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginTop: 7,
    marginBottom: 25,
  },
  tokenCard: {
    backgroundColor: Colors.primary,
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginBottom: 22,
  },
  tokenLabel: {
    color: Colors.white,
    fontSize: 13,
    letterSpacing: 1,
  },
  tokenNumber: {
    color: Colors.white,
    fontSize: 42,
    fontWeight: "bold",
    marginVertical: 12,
  },
  statusBadge: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 18,
  },
  statusText: {
    color: Colors.success,
    fontWeight: "bold",
    fontSize: 13,
  },
  detailsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 18,
    marginBottom: 18,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 18,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  value: {
    color: Colors.text,
    fontWeight: "600",
    fontSize: 13,
  },
  waitValue: {
    color: Colors.success,
    fontWeight: "bold",
    fontSize: 13,
  },
  notice: {
    backgroundColor: "#EFF6FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 22,
  },
  noticeTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 7,
  },
  noticeText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  backButton: {
    marginTop: 14,
  },
});
