
import { MessageRepository } from "../repositories/MessageRepository.js";

export class MessageService {

  constructor() {
    this.messageRepository = new MessageRepository();
  }

  async findAll() {
    return await this.messageRepository.findAll();
  }

  async findById(id) {
    return await this.messageRepository.findById(id);
  }

  async create(data) {
    if (!data.title || !data.content || !data.subjectId) {
      throw new Error("Tous les champs obligatoires doivent être renseignés");
    }

    return await this.messageRepository.create({
      title: data.title,
      content: data.content,
      subjectId: Number(data.subjectId)
    });
  }

  async update(id, data) {
    const message = await this.findById(id);

    if (!message) {
      return null;
    }

    return await this.messageRepository.update(id, {
      title: data.title,
      content: data.content,
      subjectId: Number(data.subjectId)
    });
  }

  async delete(id) {
    const message = await this.findById(id);

    if (!message) {
      return false;
    }

    await this.messageRepository.delete(id);
    return true;
  }
}
