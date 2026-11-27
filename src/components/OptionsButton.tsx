import { TouchableOpacity, Text, StyleSheet } from "react-native";

type OpstionsBtnProps = {
  titulo: string;
  isActive?: boolean;
  onPress?: () => void;
};

export function OptionsButton({ titulo, isActive, onPress }: OpstionsBtnProps) {
  return (
    <TouchableOpacity style={[styles.button, isActive && styles.buttonActive]} onPress={onPress}>

      <Text style={{ color: isActive ? "#FFFFFF" : "#0521C2" }}>{titulo}</Text>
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
});
