import express from "express";

const router = express.Router();

const messages = [
    { id: 1, content: "Bonjour" },
    { id: 2, content: "Bienvenue dans TMP" }
];

// GET /messages
router.get("/", (req, res) => {

    res.status(200).json(messages);

});

export default router;