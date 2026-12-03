import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Expense } from "../types/expense";
import { categories } from "../constants/categories";
import { Line } from "./Line";

// recebe a desopesa
type CatsOptionsProps = {
  expense: Expense;
};

export function CatsOptions({ expense }: CatsOptionsProps) {
    //encontra a categoria de acordo com o id da categoria da despesa
  const category = categories.find((item) => item.id === expense.categoryId);

  const [ano, mes, dia] = expense.date.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia); 
  const mesCurto = data.toLocaleDateString("pt-PT", { month: "short" }); //short é para abreviar
  const dataFormatada = `${dia} ${mesCurto} ${ano}`;

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>Categoria</Text>

        {category ? (
          <View
            style={[styles.badge, { backgroundColor: `${category.color}20` }]}
          >
            <Ionicons
              name={category.icon as keyof typeof Ionicons.glyphMap}
              size={16}
              color={category.color}
            />
            <Text style={styles.value}>{category.name}</Text>
          </View>
        ) : (
          <Text style={styles.value}>Categoria desconhecida</Text>
        )}
      </View>

      <Line />

      <View style={styles.row}>
        <Text style={styles.label}>Data</Text>
        <Text style={styles.value}>{dataFormatada}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 16,
  },
  row: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    color: "#52637E",
    fontSize: 14,
  },
  value: {
    color: "#14213D",
    fontSize: 14,
    fontWeight: "600",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
  },
});