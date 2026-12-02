import type { Expense } from "../types/expense";

export function createInitialExpenses(userId: string): Expense[] {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = hoje.getMonth();

  function formatarData(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
  }

  return [
    {
      id: "demo-supermercado",
      userId,
      categoryId: "alimentacao",
      description: "Compras no supermercado",
      amount: "32.45",
      date: formatarData(hoje),
    },
    {
      id: "demo-passe",
      userId,
      categoryId: "transportes",
      description: "Carregamento do passe",
      amount: "30.00",
      date: formatarData(new Date(ano, mes, 1)),
    },
    {
      id: "demo-cinema",
      userId,
      categoryId: "lazer",
      description: "Bilhete de cinema",
      amount: "7.50",
      date: formatarData(new Date(ano, mes - 1, 21)),
    },
    {
      id: "demo-musica",
      userId,
      categoryId: "subscricoes",
      description: "Subscrição de música",
      amount: "6.99",
      date: formatarData(new Date(ano, mes - 1, 10)),
    },
  ];
}