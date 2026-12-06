
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Colors from "../constants/colors";
import CustomButton from "../components/CustomButton";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Q</Text>

      <Text style={styles.title}>Queue-Free Clinic</Text>

      <Text style={styles.subtitle}>
        Clinic Queue Management App
      </Text>

      <Text style={styles.description}>
        Book your clinic token and save your waiting time.
      </Text>

      <View style={styles.buttons}>
        <CustomButton
          title="Sign In"
          onPress={() => router.push("/login")}
        />

        <View style={styles.spacing}>
          <CustomButton
            title="Create Account"
            backgroundColor={Colors.secondary}
            onPress={() => router.push("/register")}
          />
        </View>

        <View style={styles.spacing}>
          <CustomButton
            title="Browse Clinics"
            onPress={() => router.push("/clinics")}
          />
        </View>

        <View style={styles.spacing}>
          <CustomButton
            title="My Token"
            backgroundColor={Colors.success}
            onPress={() => router.push("/my-token")}
          />
        </View>

        <View style={styles.spacing}>
          <CustomButton
            title="Staff Queue"
            backgroundColor="#7C3AED"
            onPress={() => router.push("/staff-queue")}
          />
        </View>

        <View style={styles.spacing}>
          <CustomButton
            title="Appointment History"
            backgroundColor="#475569"
            onPress={() => router.push("/history")}
          />
        </View>
      </View>

      <Text style={styles.note}>Simple. Smart. Queue-Free.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    color: Colors.white,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 34,
    fontWeight: "bold",
    overflow: "hidden",
    marginBottom: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: Colors.text,
    textAlign: "center",
    marginBottom: 7,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 22,
  },
  buttons: {
    width: "100%",
  },
  spacing: {
    marginTop: 9,
  },
  note: {
    marginTop: 18,
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
