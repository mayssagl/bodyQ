import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AppInput from "../components/AppInput";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../constants/colors";

export default function SignUpScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>BodyQ</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <AppInput placeholder="Full Name" />
      <AppInput placeholder="Email" keyboardType="email-address" />
      <AppInput placeholder="Password" secureTextEntry />

      <PrimaryButton title="Sign Up" onPress={() => {}} />

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>
          Already have an account? <Text style={styles.linkAccent}>Sign in</Text>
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
