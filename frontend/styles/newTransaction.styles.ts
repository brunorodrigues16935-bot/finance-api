import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
  },

  input: {
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },

  typeContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  typeButton: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  activeIncome: {
    backgroundColor: "#166534",
  },

  activeExpense: {
    backgroundColor: "#991b1b",
  },

  typeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#22c55e",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});