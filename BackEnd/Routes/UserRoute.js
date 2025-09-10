const express = require("express");
const router = express.Router();
const { Register, showUsers, showUser, deleteUser, updateUser } = require("../Controllers/UserController");
const isAuthenticated = require("../Middlewares/isAuthenticated");
const isAdmin = require("../Middlewares/isAdmin");

router.post('/register', Register);

router.get('/users', isAuthenticated, isAdmin, showUsers);

router.route('/users/:id')
  .all(isAuthenticated)
  .get(showUser)
  .delete(deleteUser)
  .put(updateUser);

module.exports = router;