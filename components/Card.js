import { View, StyleSheet } from "react-native";

export default function Card({ children }) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#2202aa",
  },
});
