import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AppInput from "../components/AppInput";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../constants/colors";

export default function SignInScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* Logo / Title */}
      <Text style={styles.logo}>BodyQ</Text>
      <Text style={styles.subtitle}>Train smart. Live better.</Text>

      {/* Inputs */}
      <AppInput placeholder="Email" keyboardType="email-address" />
      <AppInput placeholder="Password" secureTextEntry />

      {/* Button */}
      <PrimaryButton title="Sign In" onPress={() => {}} />

      {/* Footer */}
      <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
        <Text style={styles.link}>
          New to BodyQ? <Text style={styles.linkAccent}>Create account</Text>
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    fontSize: 40,
    fontWeight: "800",
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.textLight,
    textAlign: "center",
    marginBottom: 40,
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    color: COLORS.textLight,
  },
  linkAccent: {
    color: COLORS.accent,
    fontWeight: "600",
  },
});
