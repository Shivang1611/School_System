dotenv.config();
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import { sequelize } from "./models/index.js";
import { User } from "./models/User.js";

sequelize.sync({ alter: true }).then(() => {
  console.log("✅ Database synced");
});



const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.send("Backend is running 🚀");
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

