
import express from "express";
import { MessageService } from "../services/MessageService.js";

const router = express.Router();
const messageService = new MessageService();

// GET : récupérer tous les messages
router.get("/", async (req, res) => {
  try {
    const messages = await messageService.findAll();
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET : récupérer un message par ID
router.get("/:id", async (req, res) => {
  try {
    const message = await messageService.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.status(200).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST : créer un message
router.post("/", async (req, res) => {
  try {
    const message = await messageService.create(req.body);
    res.status(201).json(message);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT : modifier un message
router.put("/:id", async (req, res) => {
  try {
    const message = await messageService.update(req.params.id, req.body);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.status(200).json(message);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE : supprimer un message
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await messageService.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.status(200).json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
