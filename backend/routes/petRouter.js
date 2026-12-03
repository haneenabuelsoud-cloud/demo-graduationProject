import { Router } from "express";

import {
  addPet,
  getAllPets,
  getPetById,
  updatePet,
  deletePet,
} from "../controllers/petController.js";

import authinticationMiddleware from "../middlewares/authinticationMiddleware.js";

const router= Router();

// Protect all pet routes

// Add Pet
router.post("/", authinticationMiddleware,addPet);

// Get All Pets
router.get("/", authinticationMiddleware,getAllPets);

// Get Pet By ID
router.get("/:id", authinticationMiddleware,getPetById);

// Update Pet
router.put("/:id", authinticationMiddleware,updatePet);

// Delete Pet
router.delete("/:id", authinticationMiddleware,deletePet);

export default router;
