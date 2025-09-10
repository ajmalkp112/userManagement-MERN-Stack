const express = require("express");
const { PasswordChangeController } = require("../Controllers/PasswordChangeController");
const router = express.Router();
const isAuthenticated = require("../Middlewares/isAuthenticated");

router.put('/passwordChange', isAuthenticated, PasswordChangeController);

module.exports = router;