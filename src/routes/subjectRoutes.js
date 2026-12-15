
import express from "express";
import { SubjectService } from "../services/SubjectService.js";

const router = express.Router();
const subjectService = new SubjectService();

// GET : récupérer toutes les matières
router.get("/", async (req, res) => {
  try {
    const subjects = await subjectService.findAll();
    res.status(200).json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : récupérer une matière par ID
router.get("/:id", async (req, res) => {
  try {
    const subject = await subjectService.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.status(200).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST : créer une matière
router.post("/", async (req, res) => {
  try {
    const subject = await subjectService.create(req.body);
    res.status(201).json(subject);
  } catch (error) {
    res.status(error.code === "P2002" ? 409 : 400)
      .json({ message: error.message });
  }
});

// PUT : modifier une matière
router.put("/:id", async (req, res) => {
  try {
    const subject = await subjectService.update(req.params.id, req.body);

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.status(200).json(subject);
  } catch (error) {
    res.status(error.code === "P2002" ? 409 : 400)
      .json({ message: error.message });
  }
});

// DELETE : supprimer une matière
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await subjectService.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.status(200).json({ message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
