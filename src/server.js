// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");

// const { sequelize } = require("./database/models");
// const userRoutes = require("./routes/user.routes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/users", userRoutes);

// app.get("/", (req, res) => res.json({ message: "Server + ORM Running!" }));

// // Connect DB
// sequelize
//     .authenticate()
//     .then(() => console.log("MySQL connected using Sequelize ORM"))
//     .catch((err) => console.error("DB error:", err));

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
require('dotenv').config();
const userRoutes = require('./routes/user.routes');


const app = express();
app.use(express.json());

// Routes
app.use('/users', userRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
