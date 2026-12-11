
import { teachers } from "../data/teachers.js";
import { Teacher } from "../models/Teacher.js";

export class TeacherService {

    // GET : récupérer tous les enseignants
    findAll() {
        return teachers;
    }

    // GET : rechercher par ID
    findById(id) {
        return teachers.find(t => t.id === id);
    }

    // POST : ajouter un enseignant
    create(nom, prenom) {

        const id = teachers.length > 0
            ? Math.max(...teachers.map(t => t.id)) + 1
            : 1;

        const teacher = new Teacher(id, nom, prenom);

        teachers.push(teacher);

        return teacher;
    }

    // PUT : modifier un enseignant
    update(id, nom, prenom) {

        const index = teachers.findIndex(t => t.id === id);

        if (index === -1) {
            return null;
        }

        teachers[index].nom = nom;
        teachers[index].prenom = prenom;

        return teachers[index];
    }

    // DELETE : supprimer un enseignant
    delete(id) {

        const index = teachers.findIndex(t => t.id === id);

        if (index === -1) {
            return false;
        }

        teachers.splice(index, 1);

        return true;
    }

}
