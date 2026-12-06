import { Router } from "express";

import {
  addStrayReport,
  getAllStrayReports,
} from "../controllers/strayReportController.js";

import authinticationMiddleware from "../middlewares/authinticationMiddleware.js";

const router = Router();

// Protect all stray report routes
router.use(authinticationMiddleware);

// Add Stray Animal Report
router.post("/", addStrayReport);

// Get All Stray Animal Reports
router.get("/", getAllStrayReports);

export default router;
