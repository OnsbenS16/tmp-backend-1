import prisma from "../config/prisma.js";

export class TeacherRepository {

    // GET : récupérer tous les enseignants
    async findAll() {
        return await prisma.teacher.findMany();
    }

    // GET : récupérer un enseignant par ID
    async findById(id) {
        return await prisma.teacher.findUnique({
            where: {
                id: Number(id)
            }
        });
    }

    // POST : créer un enseignant
    async create(nom, prenom, email, bureau) {
        return await prisma.teacher.create({
            data: {
                nom,
                prenom,
                email,
                bureau
            }
        });
    }

    // PUT : modifier un enseignant
    async update(id, nom, prenom, email, bureau) {
        return await prisma.teacher.update({
            where: {
                id: Number(id)
            },
            data: {
                nom,
                prenom,
                email,
                bureau
            }
        });
    }

    // DELETE : supprimer un enseignant
    async delete(id) {
        return await prisma.teacher.delete({
            where: {
                id: Number(id)
            }
        });
    }

    // BONUS : rechercher un enseignant par email
    async findByEmail(email) {
        return await prisma.teacher.findUnique({
            where: {
                email
            }
        });
    }

    // BONUS : rechercher des enseignants par bureau
    async findByOffice(bureau) {
        return await prisma.teacher.findMany({
            where: {
                bureau
            }
        });
    }






// BONUS : filtrer et trier les enseignants
async findAllWithFilters(bureau, sort) {
    return await prisma.teacher.findMany({
        where: bureau ? { bureau } : {},
        orderBy: sort === "nom" ? { nom: "asc" } : undefined
    });
}


}
