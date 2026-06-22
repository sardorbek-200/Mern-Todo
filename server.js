const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({
    origin: "*", // Hammasiga ruxsat berish
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use("/api/v1", require("./routes/todo.route"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));
