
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

        <View style={styles.buttonSpacing}>
          <CustomButton
            title="Create Account"
            backgroundColor={Colors.secondary}
            onPress={() => router.push("/register")}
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
    width: 80,
    height: 80,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    color: Colors.white,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 40,
    fontWeight: "bold",
    overflow: "hidden",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 18,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 40,
  },
  buttons: {
    width: "100%",
  },
  buttonSpacing: {
    marginTop: 14,
  },
  note: {
    marginTop: 35,
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
