require("dotenv").config();

module.exports = {
  dialect: process.env.DIALECT || "postgres",
  database: process.env.DB_NAME || "usarpdb",
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "12345",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  define: {
    timestamps: true,
    underscored: true,
  },
};
