
import express from "express";
import { TeacherService } from "../services/TeacherService.js";

const router = express.Router();
const teacherService = new TeacherService();

// GET : récupérer tous les enseignants
router.get("/", async (req, res) => {
  try {
    const teachers = await teacherService.findAll();
    res.status(200).json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : filtrer et trier les enseignants
router.get("/filter", async (req, res) => {
  try {
    const { bureau, sort } = req.query;

    const teachers = await teacherService.findAllWithFilters(
      bureau,
      sort
    );

    res.status(200).json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : rechercher un enseignant par email
router.get("/email/:email", async (req, res) => {
  try {
    const teacher = await teacherService.findByEmail(req.params.email);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : rechercher les enseignants par bureau
router.get("/bureau/:bureau", async (req, res) => {
  try {
    const teachers = await teacherService.findByOffice(req.params.bureau);
    res.status(200).json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : récupérer un enseignant par son ID
router.get("/:id", async (req, res) => {
  try {
    const teacher = await teacherService.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST : créer un enseignant
router.post("/", async (req, res) => {
  try {
    const { nom, prenom, email, bureau } = req.body;

    const teacher = await teacherService.create(
      nom?.trim(),
      prenom?.trim(),
      email?.trim(),
      bureau?.trim()
    );

    res.status(201).json(teacher);
  } catch (error) {
    const status = error.code === "P2002" ? 409 : 400;
    res.status(status).json({ message: error.message });
  }
});

// PUT : modifier un enseignant
router.put("/:id", async (req, res) => {
  try {
    const { nom, prenom, email, bureau } = req.body;

    const teacher = await teacherService.update(
      req.params.id,
      nom?.trim(),
      prenom?.trim(),
      email?.trim(),
      bureau?.trim()
    );

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(teacher);
  } catch (error) {
    const status = error.code === "P2002" ? 409 : 400;
    res.status(status).json({ message: error.message });
  }
});

// DELETE : supprimer un enseignant
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await teacherService.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      message: "Teacher deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
