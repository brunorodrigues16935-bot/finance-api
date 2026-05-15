const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express(); 

app.use(cors());
app.use(express.json());


app.use("/api", userRoutes);
app.use("/api", transactionRoutes);

app.get("/", (req, res) => {
  res.send("API rodando");
});

const PORT = process.env.PORT || 3333;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});