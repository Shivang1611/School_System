import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";

const User = sequelize.define("User", {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("ADMIN", "TEACHER", "STUDENT", "PARENT"),
    allowNull: false,
  },
});

export { User };
