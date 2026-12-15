/*import { TeacherService } from "./services/TeacherService.js";
import { Logger } from "./utils/Logger.js";
import { displayBanner } from "./utils/displayBanner.js";
import { config } from "./config.js";

// Afficher la bannière
displayBanner();

// Afficher les informations
Logger.info(`Application : ${config.appName}`);
Logger.info(`Version : ${config.version}`);
Logger.info(`Environnement : ${config.environment}`);

// Initialiser le service
const teacherService = new TeacherService();

// Afficher tous les enseignants
Logger.info("Récupération des enseignants");

console.log(teacherService.findAll());

// Rechercher un enseignant
console.log(teacherService.findById(2));

// Afficher le nombre
Logger.success(
    `Nombre total d'enseignants : ${teacherService.count()}`
);
*/


/*

import express from "express";
import teacherRoutes from "./routes/teacherRoutes.js";
import { config } from "./config.js";
import { Logger } from "./utils/Logger.js";

Logger.success("TMP Backend démarré");

const PORT = config.port;
const app = express();

// Routes enseignants
app.use("/teachers", teacherRoutes);

// Route d'accueil
app.get("/", (req, res) => {
    res.send("Bienvenue sur TMP API");
});

// Fonctionnalité 1 : subjects
app.get("/subjects", (req, res) => {
    res.json([
        { id: 1, name: "JavaScript" },
        { id: 2, name: "Python" },
        { id: 3, name: "Java" }
    ]);
});

// Fonctionnalité 2 : messages
app.get("/messages", (req, res) => {
    res.json([
        { id: 1, content: "Bonjour" },
        { id: 2, content: "Bienvenue dans TMP" }
    ]);
});

// Fonctionnalité 3 : status
app.get("/status", (req, res) => {
    res.json({
        status: "OK"
    });
});

// Fonctionnalité 4 : about
app.get("/about", (req, res) => {
    res.json({
        name: "TMP Backend",
        version: "1.0.0",
        description: "API de gestion des enseignants"
    });
});

// Fonctionnalité 5 : api
app.get("/api", (req, res) => {
    res.json({
        routes: [
            "/",
            "/teachers",
            "/teachers/:id",
            "/subjects",
            "/messages",
            "/status",
            "/about",
            "/api"
        ]
    });
});

// Démarrage du serveur
app.listen(PORT, () => {
    Logger.success(`Serveur démarré sur le port ${PORT}`);
});


*/




import express from "express";

import teacherRoutes from "./routes/teacherRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";


import { config } from "./config.js";
import { Logger } from "./utils/Logger.js";

const app = express();

const PORT = config.port;

// Middleware pour recevoir les données JSON
app.use(express.json());

// Route d'accueil
app.get("/", (req, res) => {
    res.json({
        message: "Bienvenue sur TMP API v1"
    });
});

// Connexion des routeurs
app.use("/teachers", teacherRoutes);
app.use("/subjects", subjectRoutes);
app.use("/messages", messageRoutes);

// Route de statut
app.get("/status", (req, res) => {
    res.status(200).json({
        status: "UP"
    });
});

// Route à propos
app.get("/about", (req, res) => {
    res.json({
        name: config.appName,
        version: config.version,
        description: "API de gestion des enseignants"
    });
});

// Documentation simple des routes
app.get("/api", (req, res) => {
    res.json({
        routes: {
            teachers: [
                "GET /teachers",
                "GET /teachers/:id",
                "POST /teachers",
                "PUT /teachers/:id",
                "DELETE /teachers/:id"
            ],
            subjects: [
                "GET /subjects"
            ],
            messages: [
                "GET /messages"
            ],
            other: [
                "GET /",
                "GET /status",
                "GET /about",
                "GET /api"
            ]
        }
    });
});

// Route inconnue : 404
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});



app.use((err, req, res, next) => {
    Logger.error(err.message);

    res.status(500).json({
        message: "Internal Server Error"
    });
});


// Démarrage du serveur
app.listen(PORT, () => {
    Logger.success(
        `${config.appName} démarré sur le port ${PORT}`
    );
});


