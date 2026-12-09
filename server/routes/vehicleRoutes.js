import express from "express";
import {
  getVehicles,
  createVehicle,
  deleteVehicle,
  updateVehicle,
} from "../controllers/vehicleController.js";

const router = express.Router();

router.get("/", getVehicles);
router.post("/", createVehicle);
router.delete("/:id", deleteVehicle);
router.put("/:id", updateVehicle);

export default router;
