
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from "react-native";

import { globalStyles } from "../../../styles/globalStyles";
import { OptionsButton } from "../../../components/OptionsButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { RecentExpense } from "../../../components/recentExpense";
import { useExpenses } from "../../../contexts/ExpenseContext";

export function TransactionsScreen() {
  const [search, setSearch] = useState("");
  const [activeOption, setActiveOption] = useState<
    "Todas" | "Categoria" | "Mês"
  >("Todas");

  const { expenses, loading } = useExpenses();

  // ordenar despesa
  const despesasOrdenadas = [...expenses].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  // pesquisar despesa
  const despesasFiltradas = despesasOrdenadas.filter((expense) =>
    (expense.description ?? "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <SafeAreaView style={globalStyles.containerInitial}>
        <Text>A carregar transações...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={globalStyles.containerInitial}>
      <ScrollView
        style={globalStyles.scrollView}
        contentContainerStyle={globalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.headerRow}>
          <View style={globalStyles.content}>
            <Text style={[globalStyles.textBold, globalStyles.rowText]}>
              Transações
            </Text>
          </View>
        </View>

        {/* pesquisa */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar transações..."
            placeholderTextColor="#888888"
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing"
          />
        </View>

        {/* filtro */}
        <View style={[globalStyles.rowOptions, { top: 50 }]}>
          <OptionsButton
            titulo="Todas"
            isActive={activeOption === "Todas"}
            onPress={() => setActiveOption("Todas")}
          />

          <OptionsButton
            titulo="Categoria"
            isActive={activeOption === "Categoria"}
            onPress={() => setActiveOption("Categoria")}
          />

          <OptionsButton
            titulo="Mês"
            isActive={activeOption === "Mês"}
            onPress={() => setActiveOption("Mês")}
          />
        </View>

        {/* desapesas */}
        <View style={{marginTop: 70}}>
          <RecentExpense expenses={despesasFiltradas} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    marginVertical: 12,
  },

  searchInput: {
    top: 25,
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#000000",
    borderWidth: 1,
    borderColor: "#1B88DF",
  },
});
