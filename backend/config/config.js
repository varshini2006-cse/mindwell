require("dotenv").config();

module.exports = {
  jwtSecret: process.env.JWT_SECRET || "fallback_secret",
  port: process.env.PORT || 5000,
  jwtExpiresIn: "7d",
  groqApiKey: process.env.GROQ_API_KEY || "",
  dbHost: process.env.DB_HOST || "localhost",
  dbPort: parseInt(process.env.DB_PORT, 10) || 5432,
  dbUser: process.env.DB_USER || "postgres",
  dbPassword: process.env.DB_PASSWORD || process.env.DB_PASS || "root",
  dbName: process.env.DB_NAME || "db",
  dbAdminDatabase: process.env.DB_ADMIN_DATABASE || "postgres",
};
