
import { TeacherRepository } from "../repositories/TeacherRepository.js";

export class TeacherService {

    constructor() {
        this.teacherRepository = new TeacherRepository();
    }

    // GET : récupérer tous les enseignants
    async findAll() {
        return await this.teacherRepository.findAll();
    }

    // GET : rechercher un enseignant par ID
    async findById(id) {
        const teacher = await this.teacherRepository.findById(id);

        if (!teacher) {
            return null;
        }

        return teacher;
    }

    // POST : créer un enseignant
    async create(nom, prenom, email, bureau) {

        if (!nom || !prenom || !email || !bureau) {
            throw new Error("Tous les champs sont obligatoires");
        }

        const existingTeacher =
            await this.teacherRepository.findByEmail(email);

        if (existingTeacher) {
            throw new Error("Cet email est déjà utilisé");
        }

        return await this.teacherRepository.create(
            nom,
            prenom,
            email,
            bureau
        );
    }

    // PUT : modifier un enseignant
    async update(id, nom, prenom, email, bureau) {

        const teacher = await this.findById(id);

        if (!teacher) {
            return null;
        }

        const existingTeacher =
            await this.teacherRepository.findByEmail(email);

        if (existingTeacher && existingTeacher.id !== Number(id)) {
            throw new Error("Cet email est déjà utilisé");
        }

        return await this.teacherRepository.update(
            id,
            nom,
            prenom,
            email,
            bureau
        );
    }

    // DELETE : supprimer un enseignant
    async delete(id) {

        const teacher = await this.findById(id);

        if (!teacher) {
            return false;
        }

        await this.teacherRepository.delete(id);

        return true;
    }

    // BONUS : rechercher par email
    async findByEmail(email) {
        return await this.teacherRepository.findByEmail(email);
    }

    // BONUS : rechercher par bureau
    async findByOffice(bureau) {
        return await this.teacherRepository.findByOffice(bureau);
    }



/*

async findAllWithFilters(bureau, sort) {
    return await this.teacherRepository.findAllWithFilters(bureau, sort);
}

}*/




async findAllWithFilters(bureau, sort) {
    console.log("TeacherRepository :", this.teacherRepository);

    return await this.teacherRepository.findAllWithFilters(bureau, sort);
}

}
