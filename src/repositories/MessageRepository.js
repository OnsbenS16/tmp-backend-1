
import prisma from "../config/prisma.js";

export class MessageRepository {

  async findAll() {
    return await prisma.message.findMany();
  }

  async findById(id) {
    return await prisma.message.findUnique({
      where: { id: Number(id) }
    });
  }

  async create(data) {
    return await prisma.message.create({
      data
    });
  }

  async update(id, data) {
    return await prisma.message.update({
      where: { id: Number(id) },
      data
    });
  }

  async delete(id) {
    return await prisma.message.delete({
      where: { id: Number(id) }
    });
  }
}
