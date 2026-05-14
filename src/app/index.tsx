import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.subtitle}>
        Let’s experience the joy of telecare AI.
      </Text>

      <Text style={styles.label}>Email Address</Text>

      <TextInput
        placeholder="mobiledev@gmail.com"
        placeholderTextColor="#999"
        style={styles.activeInput}
      />

      <Text style={styles.label}>Password</Text>

      <TextInput
        placeholder="Enter your password"
        placeholderTextColor="#999"
        style={styles.input}
      />

      <TouchableOpacity style={{ marginBottom: 30 }}>
        <LinearGradient
          colors={["#6a66bf", "#e072ae", "#d159e1"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            paddingVertical: 18,
            borderRadius: 18,
            alignItems: "center",
          }}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="instagram" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Don’t have an account? <Text style={styles.signup}>Sign Up.</Text>
      </Text>

      <Text style={styles.forgot}>Forgot your password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECEEEA",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0e0000",
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginTop: 15,
    marginBottom: 30,
    fontSize: 14,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },

  activeInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    fontSize: 15,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    marginBottom: 25,
    fontSize: 15,
  },

  button: {
    backgroundColor: "#696464",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 30,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginBottom: 25,
  },

  socialBtn: {
    width: 55,
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  footer: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
  },

  signup: {
    color: "#ca63b5",
    fontWeight: "bold",
  },

  forgot: {
    textAlign: "center",
    marginTop: 10,
    color: "#696468",
    fontSize: 14,
  },
});
