import express from "express";

const router = express.Router();

const subjects = [
    { id: 1, name: "JavaScript" },
    { id: 2, name: "Python" },
    { id: 3, name: "Java" }
];

// GET /subjects
router.get("/", (req, res) => {

    res.status(200).json(subjects);

});

export default router;