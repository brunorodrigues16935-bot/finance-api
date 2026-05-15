const express = require("express");
const router = express.Router();

const controller = require("../controllers/transactionController");
const auth = require("../middlewares/authMiddleware");

router.post("/transactions", auth, controller.createTransaction);
router.get("/transactions", auth, controller.getTransactions);
router.put("/transactions/:id", auth, controller.updateTransaction);
router.delete("/transactions/:id", auth, controller.deleteTransaction);
router.get("/transactions/summary", auth, controller.getSummary);

module.exports = router;