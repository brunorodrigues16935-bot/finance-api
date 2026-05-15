import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  balanceCard: {
    backgroundColor: "#22c55e",
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
  },

  balanceLabel: {
    color: "#dcfce7",
    fontSize: 16,
  },

  balanceValue: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 10,
  },

  summary: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 18,
  },

  summaryTitle: {
    color: "#94a3b8",
    marginBottom: 10,
  },

  income: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "bold",
  },

  expense: {
    color: "#ef4444",
    fontSize: 20,
    fontWeight: "bold",
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },

  transactionCard: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  transactionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  transactionType: {
    color: "#94a3b8",
    marginTop: 4,
  },

  transactionAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },

  emptyText: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 40,
  },
});