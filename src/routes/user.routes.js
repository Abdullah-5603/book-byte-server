const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/user.controller");

router.get("/", userCtrl.getAllUsers);
router.post("/", userCtrl.createUser);

module.exports = router;
