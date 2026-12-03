import { View, Text, StyleSheet, ScrollView } from "react-native";
import type { StaticScreenProps } from "@react-navigation/native";
import { useExpenses } from "../../../contexts/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";

import { globalStyles } from "../../../styles/globalStyles";
import { categories } from "../../../constants/categories";

type Props = StaticScreenProps<{ expenseId: string }>;

export function ExpenseDetailsScreen({ route }: Props) {
  const { expenses } = useExpenses();
  const expense = expenses.find((item) => item.id === route.params.expenseId);

  if (!expense) {
    return <Text>Esta despesa já não está disponível.</Text>;
  }

  return (
   <SafeAreaView
    style={[styles.container, { backgroundColor: "#FFFFFF" }]}
      edges={["top"]}
   >
    <ScrollView
    style = {globalStyles.scrollView}
    contentContainerStyle = {globalStyles.scrollContent}
    showsVerticalScrollIndicator = {false}
    >
        <View style={globalStyles.headerRow}>
            <Text style={[globalStyles.title, {color: "#000"}]}>Detalhes da despesa</Text>
        </View>

        <View style={[globalStyles.table, {backgroundColor: "#0521C2", padding: 20, marginTop: 20, borderRadius: 15}]}>
        <Text style={{ color: "#FFF", textTransform: "uppercase", fontSize: 10, marginBottom: 10 }}>Valor gasto</Text>
        <Text style={{ color: "#FFF", textTransform: "uppercase", fontWeight: "bold", fontSize: 40 }}>-{expense.amount}€</Text>
        <Text style={{ color: "#FFF", marginTop: 15, fontSize: 20, fontWeight: "bold" }}>{expense.description || "Despesa sem descrição"}</Text>
        </View>

    <View>
    <Text>{categories.find((c) => c.id === expense.categoryId)?.name || "Categoria não encontrada"}</Text>
      <Text>{expense.date}</Text>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#FFF"
    }
})