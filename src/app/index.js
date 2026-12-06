
import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/colors";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Queue-Free Clinic
      </Text>

      <Text style={styles.subtitle}>
        Clinic Queue Management App
      </Text>

      <Text style={styles.message}>
        Static UI - Coming Soon
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 20,
  },

  message: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
