import sql from "mssql/msnodesqlv8.js";
import "dotenv/config";
import process from "node:process";

const config = {
  connectionString:
    `Driver={ODBC Driver 17 for SQL Server};` +
    `Server=${process.env.DB_SERVER};` +
    `Database=${process.env.DB_DATABASE};` +
    `Trusted_Connection=Yes;` +
    `Encrypt=Yes;` +
    `TrustServerCertificate=Yes;`,
};

const pool = new sql.ConnectionPool(config);

export const connectDB = async () => {
  try {
    await pool.connect();
    console.log("Connected to SQL Server successfully");
    return pool;
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};

export default pool;
