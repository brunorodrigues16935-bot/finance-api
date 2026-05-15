import {
  View,
  Text,
 StyleSheet,
  FlatList,
} from "react-native";

import {
  useState,
  useCallback,
} from "react";

import { useFocusEffect } from "expo-router";

import { api } from "../../services/api";

type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
};

export default function Dashboard() {
  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  async function loadTransactions() {
    try {
      const response = await api.get(
        "/transactions"
      );

      setTransactions(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const income = transactions
    .filter(
      (item) => item.type === "income"
    )
    .reduce(
      (total, item) =>
        total + item.amount,
      0
    );

  const expense = transactions
    .filter(
      (item) => item.type === "expense"
    )
    .reduce(
      (total, item) =>
        total + item.amount,
      0
    );

  const balance = income - expense;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Dashboard
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Saldo Total
        </Text>

        <Text style={styles.balance}>
          R$ {balance}
        </Text>
      </View>

      <View style={styles.row}>
        <View style={styles.smallCard}>
          <Text style={styles.cardTitle}>
            Entradas
          </Text>

          <Text style={styles.income}>
            R$ {income}
          </Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.cardTitle}>
            Saídas
          </Text>

          <Text style={styles.expense}>
            R$ {expense}
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Transações
      </Text>

      <FlatList
        data={transactions}
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={({ item }) => (
          <View style={styles.transaction}>
            <Text style={styles.name}>
              {item.title}
            </Text>

            <Text
              style={[
                styles.amount,
                {
                  color:
                    item.type ===
                    "income"
                      ? "#22c55e"
                      : "#ef4444",
                },
              ]}
            >
              R$ {item.amount}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
  },

  cardTitle: {
    color: "#94a3b8",
    fontSize: 16,
  },

  balance: {
    color: "#22c55e",
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 10,
  },

  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 30,
  },

  smallCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 20,
  },

  income: {
    color: "#22c55e",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 8,
  },

  expense: {
    color: "#ef4444",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 8,
  },

  subtitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },

  transaction: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
  },

  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  amount: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "bold",
  },
});