const prisma = require("../prismaClient");

async function createTransaction(req, res) {
  const { type, amount, description } = req.body;

  if (!type || !amount) {
    return res.status(400).json({ error: "Campos obrigatórios" });
  }

  if (type !== "income" && type !== "expense") {
    return res.status(400).json({ error: "Tipo inválido" });
  }

  if (amount <= 0) {
    return res.status(400).json({
      error: "Valor deve ser maior que 0",
    });
  }

  try {
    const transaction = await prisma.transaction.create({
      data: {
        type,
        amount,
        description,
        userId: req.userId,
      },
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json(err);
  }
}

async function getTransactions(req, res) {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(transactions);
  } catch (err) {
    res.status(500).json(err);
  }
}

async function updateTransaction(req, res) {
  const { id } = req.params;
  const { type, amount, description } = req.body;

  const exists = await prisma.transaction.findFirst({
    where: {
      id: Number(id),
      userId: req.userId,
    },
  });

  if (!exists) {
    return res.status(404).json({
      error: "Transação não encontrada",
    });
  }

  try {
    const transaction = await prisma.transaction.update({
      where: {
        id: Number(id),
      },
      data: {
        type,
        amount,
        description,
      },
    });

    res.json(transaction);
  } catch (err) {
    res.status(500).json(err);
  }
}

async function deleteTransaction(req, res) {
  const { id } = req.params;

  const exists = await prisma.transaction.findFirst({
    where: {
      id: Number(id),
      userId: req.userId,
    },
  });

  if (!exists) {
    return res.status(404).json({
      error: "Transação não encontrada",
    });
  }

  try {
    await prisma.transaction.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({ message: "Deletado com sucesso" });
  } catch {
    res.status(500).json({ error: "Erro ao deletar" });
  }
}

async function getSummary(req, res) {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
    });

    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      if (t.type === "income") income += Number(t.amount);
      else expense += Number(t.amount);
    });

    res.json({
      income,
      expense,
      balance: income - expense,
    });
  } catch {
    res.status(500).json({
      error: "Erro interno do servidor",
    });
  }
}

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getSummary,
};