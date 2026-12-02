import { View, Text, StyleSheet, Image, Alert, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { RecentExpense } from "../../../components/recentExpense";
import { ExpenseCategoryChart } from "../../../components/ExpenseCategoryChart";
import { TextButton } from "../../../components/TextButton";
import { useAuth } from "../../../contexts/AuthContext";
import { globalStyles } from "../../../styles/globalStyles";
import { useExpenses } from "../../../contexts/ExpenseContext";

//demo
import { useDemoUser } from "../../../contexts/DemoUserContext";

export function InitialScreen() {
  const { user } = useAuth();
  const {demoUser} = useDemoUser();
  const { expenses } = useExpenses();
  const navigation = useNavigation();

  const diasDaSemana = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];

  const mesesAno = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const hoje = new Date();
  const nomeDia = diasDaSemana[hoje.getDay()];
  const diaDoMes = hoje.getDate();
  const nomeMes = mesesAno[hoje.getMonth()];
  const ano = hoje.getFullYear();
  const anoAtual = hoje.getFullYear();
  const mesAtual = String(hoje.getMonth() + 1).padStart(2, "0"); //o padstart é para o mes ter sempre 2 digitos ajuda a fazer o filtro dps
  const mesAtualString = `${anoAtual}-${mesAtual}`;

  //vai pegar as despesas do mes atual
  const despesaMesAtual = expenses.filter((expense) =>
    expense.date.startsWith(mesAtualString),
  );

  // para deixar tudo em euro
  const formatadorMoeda = new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
  });

  //calcula despesa do mes atual
  const totalDespesaMes = despesaMesAtual.reduce((acumulador, expense) => {
    return acumulador + Number(expense.amount);
  }, 0);

  //ordena as despesas por data
  const despesasOrdenadas = [...expenses].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  //as 3 despesas recentes
  const despesasRecentes = despesasOrdenadas.slice(0, 3);

  //logs teste
  console.log("despeses recebidas", expenses);
  console.log("quantidade despesas", expenses.length);
  console.log("Total das despesas do mês:", totalDespesaMes);
  console.log("Total Formatado", formatadorMoeda.format(totalDespesaMes));

  // dados user auth
  const nome =
  //demo
  demoUser?.name??
    user?.user_metadata?.name ?? user?.user_metadata?.full_name ?? "Utilizador";

  const userImg =
    user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture;

  const indiceMesAnterior = hoje.getMonth() === 0 ? 11 : hoje.getMonth() - 1;
  const mesFace = mesesAno[indiceMesAnterior];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: "#FFFFFF" }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={globalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.headerRow}>
          <View style={styles.content}>
            <View style={styles.bolaEsquerda} />
            <View style={styles.bolaDireita} />
            <Text style={[styles.textBold, { marginBottom: -5 }]}>Olá,</Text>
            <Text
              style={[styles.textBold, { marginLeft: -5, color: "#2541df" }]}
            >
              {" "}
              {nome}!
            </Text>
            <Text style={[globalStyles.secundaryText, {marginBottom: 15}]}>
              {nomeDia}, {diaDoMes} de {nomeMes} de {ano}
            </Text>
          </View>

          <Image
            source={
              userImg
                ? { uri: userImg }
                : require("../../../assets/default_user_logo.jpg")
            }
            style={styles.userImage}
          />
        </View>
        {/* gasto total mes */}
        <View style={styles.table}>
          <Text
            style={[
              globalStyles.secundaryText,
              { marginTop: 10, marginLeft: 13, fontSize: 17 },
            ]}
          >
            TOTAL GASTO ESTE MÊS
          </Text>
          <Text
            style={{
              color: "#0521C2",
              fontSize: 40,
              fontWeight: "bold",
              marginLeft: 13,
              marginTop: 7,
            }}
          >
            {formatadorMoeda.format(totalDespesaMes)}
          </Text>
          <Text style={globalStyles.infoArredondada}> 0% face a {mesFace}</Text>
        </View>

        {/* gasto categoria */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 30,
          }}
        >
          <Text style={[globalStyles.textBold, { fontSize: 23 }]}>
            Gastos por categoria
          </Text>
          <TextButton
            titulo="Ver mais"
            style={{ color: "blue" }}
            onPress={() => console.log("teste")}
          />
        </View>

        <View
          style={[
            styles.table,
            { marginTop: 10, paddingVertical: 20, paddingHorizontal: 10 },
          ]}
        >
          <ExpenseCategoryChart />
        </View>

        {/* despesas recentes */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 30,
          }}
        >
          <Text style={[globalStyles.textBold, { fontSize: 23 }]}>
            {" "}
            Despesas Recentes
          </Text>
          <TextButton
            titulo="Ver todas"
            style={{ color: "blue" }}
            onPress={() =>
              navigation.navigate("AppTabs", { screen: "Transacoes" })
            }
          />
        </View>

        <View
          style={[
            styles.table,
            { marginTop: 10, paddingVertical: 20, paddingHorizontal: 10 },
          ]}
        >
          <RecentExpense expenses={despesasRecentes} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    gap: 12,
  },
  textBold: {
    fontWeight: "bold",
    fontSize: 26,
  },
  userImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginLeft: 20,
    borderColor: "#1b88df",
    borderWidth: 3,
  },
  bolaEsquerda: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#E2EFFF",
    top: -20,
    left: -120,
  },

  bolaDireita: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#E2EFFF",
    top: 90,
    right: -225,
  },
  table: {
    backgroundColor: "white",
    borderStyle: "solid",
    borderColor: "#E2EFFF",
    borderWidth: 1,
    borderRadius: 15,
  },
});
