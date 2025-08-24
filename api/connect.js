// connect.js
import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const config = {
  server: process.env.DB_SERVER, 
  database: process.env.DB_DATABASE,
  options: {
    encrypt: process.env.DB_ENCRYPT === "true", 
    trustServerCertificate: true,
  },
  authentication: {
    type: "ntlm",   // Windows Authentication
    options: {
      domain: process.env.USERDOMAIN, 
      userName: process.env.USERNAME, 
      password: ""  // not needed for Windows Auth
    },
  },
  port: parseInt(process.env.DB_PORT, 10) || 1433,
};

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => {
    console.log("✅ Connected to SQL Server:", config.database);
    return pool;
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  });

export { sql, poolPromise };
