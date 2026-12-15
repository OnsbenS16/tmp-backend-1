
import prisma from "../config/prisma.js";

export class SubjectRepository {

  async findAll() {
    return await prisma.subject.findMany();
  }

  async findById(id) {
    return await prisma.subject.findUnique({
      where: { id: Number(id) }
    });
  }

  async create(data) {
    return await prisma.subject.create({
      data
    });
  }

  async update(id, data) {
    return await prisma.subject.update({
      where: { id: Number(id) },
      data
    });
  }

  async delete(id) {
    return await prisma.subject.delete({
      where: { id: Number(id) }
    });
  }
}
