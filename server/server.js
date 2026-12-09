import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import process from "node:process";
import { connectDB } from "./config/db.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use("/api/vehicles", vehicleRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to FleetGenie API");
});

const PORT = process.env.PORT || 5000;
console.log("starting the server>>>");

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start the server:", error);
    process.exit(1);
  }
};

startServer();
