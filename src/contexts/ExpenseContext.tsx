
import { createContext, useContext, useEffect, useState } from "react";

import type { Expense } from "../types/expense";
import { useAuth } from "./AuthContext";

//demo
import { useDemoUser } from "./DemoUserContext";
import { createInitialExpenses } from "../data/initialExpenses";

// Define os dados e funções disponíveis através do Context.
type ExpenseContextProps = {
  expenses: Expense[];
  loading: boolean;
  addExpense: (expense: Omit<Expense, "id" | "userId">) => Promise<void>;
  updateExpense: (expense: Expense) => Promise<void>;
  deleteExpense: (expenseId: string) => Promise<void>;
};

// Cria o Context que vai partilhar as despesas entre os componentes.
const ExpenseContext = createContext<ExpenseContextProps | undefined>(
  undefined
);

export const ExpenseProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // Obtém o utilizador autenticado.
  const { user, loading: authLoading } = useAuth();

  //demo
  const {demoUser} = useDemoUser();
  const activateUserId = demoUser?.id ?? user?.id;
  const demoUserId = demoUser?.id;

  // Lista de despesas guardada em memória.
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Limpa as despesas quando o utilizador muda ou termina sessão.
  //tirar comentario dps da demo
  //useEffect(() => {
    //setExpenses([]);
  //}, [user?.id]);

  //demo
  useEffect(() => {
  if (demoUserId) {
    setExpenses(createInitialExpenses(demoUserId));
  } else {
    setExpenses([]);
  }
}, [demoUserId, activateUserId]);

  // Indica se a autenticação ainda está a ser verificada.
  const loading = authLoading;

  // Adiciona uma nova despesa à lista.
  const addExpense = async (
    expense: Omit<Expense, "id" | "userId">
  ): Promise<void> => {
   // if (!user) {
   // demo
   if (!activateUserId){
      throw new Error("É necessário iniciar sessão.");
    }

    // Criamos a despesa com um ID e o ID do utilizador.
    const newExpense: Expense = {
      ...expense,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      userId: activateUserId, //user.id,  demo
    };

    // Adicionamos a nova despesa à lista atual.
    setExpenses((currentExpenses) => [
      ...currentExpenses,
      newExpense,
    ]);
  };

  // Atualiza uma despesa existente.
  const updateExpense = async (updatedExpense: Expense): Promise<void> => {
    //if (!user) {
    //demo
    if (!activateUserId){
      throw new Error("É necessário iniciar sessão.");
    }

    // Substituímos a despesa antiga pela versão atualizada.
    setExpenses((currentExpenses) =>
      currentExpenses.map((expense) =>
        expense.id === updatedExpense.id
          ? { ...updatedExpense, userId: activateUserId}//user.id } demo
          : expense
      )
    );
  };

  // Elimina uma despesa através do seu ID.
  const deleteExpense = async (expenseId: string): Promise<void> => {
    //if (!user) {
    //demo
    if (!activateUserId){
      throw new Error("É necessário iniciar sessão.");
    }

    // Criamos uma lista sem a despesa selecionada.
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== expenseId)
    );
  };

  // Disponibiliza a lista e as funções aos restantes componentes.
  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        loading,
        addExpense,
        updateExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

// Hook para utilizar o Context sem repetir useContext.
export const useExpenses = () => {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error(
      "useExpenses deve ser utilizado dentro de ExpenseProvider."
    );
  }

  return context;
};
