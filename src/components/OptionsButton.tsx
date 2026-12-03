import { TouchableOpacity, Text, StyleSheet } from "react-native";

type OpstionsBtnProps = {
  titulo: string;
  isActive?: boolean;
  onPress?: () => void;
  variant?: "primary" | "danger";
};

export function OptionsButton({
  titulo,
  isActive,
  onPress,
  variant,
}: OpstionsBtnProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.button,
        isActive && styles.buttonActive,
        variant && styles.actionButton,
        variant === "primary" && styles.primaryButton,
        variant === "danger" && styles.dangerButton,
      ]}
    >
      <Text
        style={[
          { color: isActive ? "#FFFFFF" : "#0521C2" },
          variant && styles.actionText,
          variant === "primary" && { color: "#FFFFFF" },
          variant === "danger" && { color: "#AE384A" },
        ]}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderWidth: 1,
    backgroundColor: "#E2EFFF",
    borderColor: "#E2EFFF",
    borderRadius: 15,
    color: "#0521C2",
  },
  buttonActive: {
    backgroundColor: "#0521C2",
    borderColor: "#0521C2",
  },
  actionButton: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0,
  },
  primaryButton: {
    minHeight: 52,
    backgroundColor: "#0521C2",
    borderRadius: 15,
  },
  dangerButton: {
    minHeight: 46,
    backgroundColor: "transparent",
  },
  actionText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
