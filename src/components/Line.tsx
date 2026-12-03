import { StyleSheet, View } from "react-native";

export function Line() {
  return <View style={styles.line} />;
}

const styles = StyleSheet.create({
  line: {
    height: 2,
    backgroundColor: "#E2E9F4",
  },
});