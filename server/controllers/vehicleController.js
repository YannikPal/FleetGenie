import pool from "../config/db.js";
import sql from "mssql/msnodesqlv8.js";

export const getVehicles = async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT * FROM dbo.Vehicles
    `);

    res.status(200).json(result.recordset);
  } catch (error) {
    console.error("Error retrieving vehicles:", error);

    res.status(500).json({
      message: "Unable to retrieve vehicles",
    });
  }
};

export const createVehicle = async (req, res) => {
  try {
    const {
      Vin,
      Plate,
      Make,
      Model,
      Year,
      Color,
      Type,
      Mileage,
      FuelType,
      Status,
    } = req.body ?? {};

    // Required field validation
    if (
      [Vin, Plate, Make, Model, Type, FuelType, Status].some(
        (value) => typeof value !== "string" || !value.trim(),
      )
    ) {
      return res.status(400).json({
        message: "Please provide all required fields.",
      });
    }

    // Normalize VIN
    const normalizedVin = Vin.trim().toUpperCase();

    // VIN validation
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(normalizedVin)) {
      return res.status(400).json({
        message: "Please enter a valid 17-character VIN.",
      });
    }

    // Text length validation
    if (
      Plate.trim().length > 15 ||
      Make.trim().length > 50 ||
      Model.trim().length > 50 ||
      (Color != null && (typeof Color !== "string" || Color.trim().length > 30))
    ) {
      return res.status(400).json({
        message: "Invalid field length or color.",
      });
    }

    // Year validation
    if (
      !Number.isInteger(Year) ||
      Year < 1981 ||
      Year > new Date().getFullYear() + 1
    ) {
      return res.status(400).json({
        message: "Please enter a valid vehicle year.",
      });
    }

    // Mileage validation
    if (!Number.isInteger(Mileage) || Mileage < 0 || Mileage > 2147483647) {
      return res.status(400).json({
        message: "Please enter a valid mileage.",
      });
    }

    // Dropdown validation
    const validTypes = [
      "Sedan",
      "SUV",
      "Crossover",
      "Truck",
      "Hatchback",
      "Coupe",
      "Minivan",
      "Van",
    ];

    const validFuelTypes = ["Electric", "Hybrid", "Diesel", "Gasoline"];

    const validStatuses = ["Available", "In Use", "Maintenance"];

    if (
      !validTypes.includes(Type) ||
      !validFuelTypes.includes(FuelType) ||
      !validStatuses.includes(Status)
    ) {
      return res.status(400).json({
        message: "Invalid vehicle type, fuel type or status.",
      });
    }

    // Check for duplicate VIN
    const existingVehicle = await pool
      .request()
      .input("Vin", sql.VarChar(17), normalizedVin).query(`
        SELECT Id FROM dbo.Vehicles
        WHERE VIN = @Vin
      `);

    if (existingVehicle.recordset.length > 0) {
      return res.status(409).json({
        message: "A vehicle with this VIN already exists.",
      });
    }

    // Insert new vehicle
    const result = await pool
      .request()
      .input("Vin", sql.VarChar(17), normalizedVin)
      .input("Plate", sql.VarChar(15), Plate.trim().toUpperCase())
      .input("Make", sql.NVarChar(50), Make.trim())
      .input("Model", sql.NVarChar(50), Model.trim())
      .input("Year", sql.Int, Year)
      .input("Color", sql.NVarChar(30), Color?.trim() || null)
      .input("Type", sql.NVarChar(30), Type)
      .input("Mileage", sql.Int, Mileage)
      .input("FuelType", sql.NVarChar(30), FuelType)
      .input("Status", sql.NVarChar(20), Status).query(`
        INSERT INTO dbo.Vehicles (
          VIN,
          Plate,
          Make,
          Model,
          [Year],
          Color,
          [Type],
          Mileage,
          FuelType,
          [Status]
        )
        OUTPUT INSERTED.*
        VALUES (
          @Vin,
          @Plate,
          @Make,
          @Model,
          @Year,
          @Color,
          @Type,
          @Mileage,
          @FuelType,
          @Status
        )
      `);

    return res.status(201).json({
      message: "Vehicle registered successfully.",
      vehicle: result.recordset[0],
    });
  } catch (error) {
    console.error("Error creating vehicle:", error);

    // Handle duplicate VIN constraint violations
    const errorNumbers = [
      error.number,
      error.originalError?.number,
      error.originalError?.info?.number,
      ...(error.precedingErrors || []).map((e) => e.number),
    ];

    if (errorNumbers.includes(2601) || errorNumbers.includes(2627)) {
      return res.status(409).json({
        message: "A vehicle with this VIN already exists.",
      });
    }

    return res.status(500).json({
      message: "Unable to register vehicle.",
    });
  }
};

export const deleteVehicle = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Validate vehicle ID
    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
      return res.status(400).json({
        message: "Invalid vehicle ID.",
      });
    }

    const result = await pool.request().input("Id", sql.Int, id).query(`
        DELETE FROM dbo.Vehicles
        WHERE Id = @Id
      `);

    // Check whether a vehicle was deleted
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: "Vehicle not found.",
      });
    }

    return res.status(200).json({
      message: "Vehicle deleted successfully.",
      id: id,
    });
  } catch (error) {
    console.error("Error deleting vehicle:", error);

    return res.status(500).json({
      message: "Unable to delete vehicle.",
    });
  }
};

export const updateVehicle = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      Plate,
      Make,
      Model,
      Year,
      Color,
      Type,
      FuelType,
      MileageOut,
      MileageIn,
      Status,
      MaintenanceNote,
    } = req.body ?? {};

    // Validate vehicle ID
    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
      return res.status(400).json({
        message: "Invalid vehicle ID.",
      });
    }

    // Validate required fields
    if (
      [Plate, Make, Model, Type, FuelType, Status].some(
        (value) => typeof value !== "string" || !value.trim(),
      )
    ) {
      return res.status(400).json({
        message: "Please complete all required fields.",
      });
    }

    // Validate year
    if (
      !Number.isInteger(Year) ||
      Year < 1981 ||
      Year > new Date().getFullYear() + 1
    ) {
      return res.status(400).json({
        message: "Invalid vehicle year.",
      });
    }

    // Validate mileage
    const validMileage = (value) =>
      value === null ||
      (Number.isInteger(value) && value >= 0 && value <= 2147483647);

    if (!validMileage(MileageOut) || !validMileage(MileageIn)) {
      return res.status(400).json({
        message: "Invalid mileage.",
      });
    }

    if (MileageIn !== null && (MileageOut === null || MileageIn < MileageOut)) {
      return res.status(400).json({
        message: "Mileage In requires a valid Mileage Out and cannot be lower.",
      });
    }

    // Validate status
    const validStatuses = ["Available", "In Use", "Maintenance"];

    if (!validStatuses.includes(Status)) {
      return res.status(400).json({
        message: "Invalid vehicle status.",
      });
    }

    // Validate field lengths
    if (
      Plate.trim().length > 15 ||
      Make.trim().length > 50 ||
      Model.trim().length > 50 ||
      (Color != null && (typeof Color !== "string" || Color.length > 30)) ||
      (MaintenanceNote != null &&
        (typeof MaintenanceNote !== "string" || MaintenanceNote.length > 1000))
    ) {
      return res.status(400).json({
        message: "Invalid field length.",
      });
    }

    const validTypes = [
      "Sedan",
      "SUV",
      "Crossover",
      "Truck",
      "Hatchback",
      "Coupe",
      "Minivan",
      "Van",
    ];

    const validFuelTypes = ["Electric", "Hybrid", "Diesel", "Gasoline"];

    if (!validTypes.includes(Type) || !validFuelTypes.includes(FuelType)) {
      return res.status(400).json({
        message: "Invalid vehicle type or fuel type.",
      });
    }

    // Update vehicle
    const result = await pool
      .request()
      .input("Id", sql.Int, id)
      .input("Plate", sql.VarChar(15), Plate.trim().toUpperCase())
      .input("Make", sql.NVarChar(50), Make.trim())
      .input("Model", sql.NVarChar(50), Model.trim())
      .input("Year", sql.Int, Year)
      .input("Color", sql.NVarChar(30), Color?.trim() || null)
      .input("Type", sql.NVarChar(30), Type)
      .input("FuelType", sql.NVarChar(30), FuelType)
      .input("MileageOut", sql.Int, MileageOut)
      .input("MileageIn", sql.Int, MileageIn)
      .input("Status", sql.NVarChar(20), Status)
      .input(
        "MaintenanceNote",
        sql.NVarChar(1000),
        MaintenanceNote?.trim() || null,
      ).query(`
            UPDATE dbo.Vehicles
    SET
      Plate = @Plate,
      Make = @Make,
      Model = @Model,
      [Year] = @Year,
      Color = @Color,
      [Type] = @Type,
      FuelType = @FuelType,
      MileageOut = @MileageOut,
      MileageIn = @MileageIn,
      Mileage = CASE
          WHEN @MileageOut IS NOT NULL
               AND @MileageIn IS NOT NULL
               AND @MileageIn >= @MileageOut
          THEN @MileageIn
          ELSE Mileage
      END,
      [Status] = @Status,
      MaintenanceNote = @MaintenanceNote
    OUTPUT INSERTED.*
    WHERE Id = @Id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({
        message: "Vehicle not found.",
      });
    }

    return res.status(200).json({
      message: "Vehicle updated successfully.",
      vehicle: result.recordset[0],
    });
  } catch (error) {
    console.error("Error updating vehicle:", error);

    return res.status(500).json({
      message: "Unable to update vehicle.",
    });
  }
};
