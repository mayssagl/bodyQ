import { TextInput, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export default function AppInput(props) {
  return (
    <TextInput
      {...props}
      placeholderTextColor={COLORS.textLight}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.secondary,
    padding: 16,
    borderRadius: 12,
    color: COLORS.dark,
    marginBottom: 14,
    fontSize: 16,
  },
});
