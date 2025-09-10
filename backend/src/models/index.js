import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Connect to Postgres
const sequelize = new Sequelize(
  process.env.DB_NAME || "schooldb",
  process.env.DB_USER || "admin",
  process.env.DB_PASS || "admin123",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "postgres",
  }
);

// Test connection
try {
  await sequelize.authenticate();
  console.log("✅ Database connected...");
} catch (error) {
  console.error("❌ Database connection failed:", error);
}

export { sequelize };
