import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import type { StaticScreenProps } from "@react-navigation/native";
import { useExpenses } from "../../../contexts/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { globalStyles } from "../../../styles/globalStyles";
import { CatsOptions } from "../../../components/CatsOptions";
import { OptionsButton } from "../../../components/OptionsButton";
import { useState } from "react";
import { AddExpense } from "../../../components/AddExpense";

type Props = StaticScreenProps<{ expenseId: string }>;

export function ExpenseDetailsScreen({ route }: Props) {
  const navigation = useNavigation();
  const { expenses, deleteExpense } = useExpenses();
  const expense = expenses.find((item) => item.id === route.params.expenseId);

  const deleteExpenses = (id: string) => {
    Alert.alert(
      "Apagar despesa",
      "Tens a certeza de que queres apagar esta despesa?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Apagar",
          style: "destructive", //deixa o text vermelho, apenas iphonead
          onPress: async () => {
            try {
              await deleteExpense(id);
            } catch {
              Alert.alert("Erro", "Não foi possível apagar a despesa.");
              console.log(Error);
              return;
            }
            navigation.goBack();
          },
        },
      ],
    );
  };

  const [isEditing, setIsEditing] = useState(false);

  if (!expense) {
    return <Text>Esta despesa já não está disponível.</Text>;
  }

  <CatsOptions expense={expense} />;

  if (isEditing) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <ScrollView
          contentContainerStyle={{ padding: 20, gap: 16 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={globalStyles.title}>Editar despesa</Text>

          <AddExpense
            initialExpense={expense}
            onExpenseSaved={() => setIsEditing(false)}
          />

          <OptionsButton
            titulo="Cancelar"
            variant = "danger"
            onPress={() => setIsEditing(false)}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: "#FFFFFF" }]}
      edges={["top"]}
    >
      <ScrollView
        style={globalStyles.scrollView}
        contentContainerStyle={globalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.headerRow}>
          <Text style={[globalStyles.title, { color: "#000" }]}>
            Detalhes da despesa
          </Text>
        </View>

        <View
          style={[
            globalStyles.table,
            {
              backgroundColor: "#0521C2",
              padding: 20,
              marginTop: 20,
              borderRadius: 15,
            },
          ]}
        >
          <Text
            style={{
              color: "#FFF",
              textTransform: "uppercase",
              fontSize: 10,
              marginBottom: 10,
            }}
          >
            Valor gasto
          </Text>
          <Text
            style={{
              color: "#FFF",
              textTransform: "uppercase",
              fontWeight: "bold",
              fontSize: 40,
            }}
          >
            -{expense.amount}€
          </Text>
          <Text
            style={{
              color: "#FFF",
              marginTop: 15,
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            {expense.description || "Despesa sem descrição"}
          </Text>
        </View>

        <View style={{ marginTop: 30 }}>
          <CatsOptions expense={expense} />
        </View>

        <View style={{ marginTop: "auto", gap: 15, marginBottom: 20 }}>
          <OptionsButton titulo="Editar despesa" variant="primary" onPress={() => setIsEditing(true)}/>
          <OptionsButton
            titulo="Apagar despesa"
            variant="danger"
            onPress={() => deleteExpenses(expense.id)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
});
