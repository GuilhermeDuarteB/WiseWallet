import { StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";

import { categories } from "../constants/categories";
import type { Expense } from "../types/expense";

type ExpenseCategoryChartProps = {
  expenses: Expense[];
};

const moeda = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
});

export function ExpenseCategoryChart({ expenses }: ExpenseCategoryChartProps) {
  // faz a conta dos gastos por cat
  const totaisPorCategoria = new Map<string, number>();

  for (const expense of expenses) {
    const totalAnterior = totaisPorCategoria.get(expense.categoryId) ?? 0;
    totaisPorCategoria.set(
      expense.categoryId,
      totalAnterior + Number(expense.amount)
    );
  }

  // cada cat = uma parte do grafico
  const data = Array.from(totaisPorCategoria, ([id, value]) => {
    const categoria = categories.find((item) => item.id === id);

    return {
      id,
      value,
      nome: categoria?.name ?? "Sem categoria",
      color: categoria?.color ?? "#73829B",
    };
  });

  const total = data.reduce((soma, categoria) => soma + categoria.value, 0);

  if (data.length === 0) {
    return <Text style={styles.mensagem}>Sem despesas neste mês.</Text>;
  }

  return (
    <View style={styles.container}>
      <PieChart
        donut
        radius={95}
        innerRadius={68}
        data={data}
        centerLabelComponent={() => (
          <View style={styles.centro}>
            <Text style={styles.label}>Total do mês</Text>
            <Text style={styles.total}>{moeda.format(total)}</Text>
          </View>
        )}
      />

      <View style={styles.legenda}>
        {data.map((categoria) => (
          <View key={categoria.id} style={styles.linha}>
            <View style={[styles.cor, { backgroundColor: categoria.color }]} />
            <Text style={styles.nome}>{categoria.nome}</Text>
            <Text style={styles.valor}>{moeda.format(categoria.value)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 20,
  },
  centro: {
    alignItems: "center",
    gap: 4,
  },
  label: {
    fontSize: 13,
    color: "#52637E",
  },
  total: {
    fontSize: 21,
    fontWeight: "700",
    color: "#14213D",
  },
  legenda: {
    alignSelf: "stretch",
    gap: 10,
    paddingHorizontal: 12,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cor: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  nome: {
    flex: 1,
    color: "#52637E",
  },
  valor: {
    fontWeight: "600",
    color: "#14213D",
  },
  mensagem: {
    textAlign: "center",
    color: "#52637E",
  },
});