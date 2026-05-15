const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/users", authMiddleware, userController.getUsers);

router.post("/users", userController.createUser);

router.post("/login", userController.login);

router.put("/users/:id", authMiddleware, userController.updateUser);

router.delete("/users/:id", authMiddleware, userController.deleteUser);

router.get("/me", authMiddleware, userController.getMe);

module.exports = router;