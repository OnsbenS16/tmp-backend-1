
import express from "express";
import { TeacherService } from "../services/TeacherService.js";

const router = express.Router();
const teacherService = new TeacherService();

// =================================
// GET /teachers
// Récupérer tous les enseignants
// =================================
router.get("/", (req, res) => {

    const teachers = teacherService.findAll();

    res.status(200).json(teachers);

});

// =================================
// GET /teachers/:id
// Récupérer un enseignant par ID
// =================================
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID invalide"
        });
    }

    const teacher = teacherService.findById(id);

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    res.status(200).json(teacher);

});

// =================================
// POST /teachers
// Ajouter un enseignant
// =================================
router.post("/", (req, res) => {

    const { nom, prenom } = req.body;

    if (
        typeof nom !== "string" ||
        typeof prenom !== "string" ||
        !nom.trim() ||
        !prenom.trim()
    ) {
        return res.status(400).json({
            message: "Nom et prénom obligatoires"
        });
    }

    const teacher = teacherService.create(
        nom.trim(),
        prenom.trim()
    );

    res.status(201).json({
        message: "Teacher created",
        teacher: teacher
    });

});

// =================================
// PUT /teachers/:id
// Modifier un enseignant
// =================================
router.put("/:id", (req, res) => {

    const id = Number(req.params.id);
    const { nom, prenom } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID invalide"
        });
    }

    if (
        typeof nom !== "string" ||
        typeof prenom !== "string" ||
        !nom.trim() ||
        !prenom.trim()
    ) {
        return res.status(400).json({
            message: "Nom et prénom obligatoires"
        });
    }

    const teacher = teacherService.update(
        id,
        nom.trim(),
        prenom.trim()
    );

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    res.status(200).json({
        message: "Teacher updated",
        teacher: teacher
    });

});

// =================================
// DELETE /teachers/:id
// Supprimer un enseignant
// =================================
router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID invalide"
        });
    }

    const deleted = teacherService.delete(id);

    if (!deleted) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    res.status(204).send();

});

export default router;
