import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { api } from "../../services/api";

import { styles } from "../../styles/newTransaction.styles";

export default function NewTransaction() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<
    "income" | "expense"
  >("income");

  async function handleCreateTransaction() {
    try {
      await api.post("/transactions", {
        title,
        amount: Number(amount),
        type,
      });

      Alert.alert(
        "Sucesso",
        "Transação criada"
      );

      setTitle("");
      setAmount("");
      setType("income");

    } catch (error) {
      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível criar"
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Nova Transação
      </Text>

      <TextInput
        placeholder="Título"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Valor"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <View style={styles.typeContainer}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "income" &&
              styles.activeIncome,
          ]}
          onPress={() =>
            setType("income")
          }
        >
          <Text style={styles.typeText}>
            Receita
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "expense" &&
              styles.activeExpense,
          ]}
          onPress={() =>
            setType("expense")
          }
        >
          <Text style={styles.typeText}>
            Despesa
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={
          handleCreateTransaction
        }
      >
        <Text style={styles.buttonText}>
          Salvar
        </Text>
      </TouchableOpacity>
    </View>
  );
}