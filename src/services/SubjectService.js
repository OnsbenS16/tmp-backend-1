
import { SubjectRepository } from "../repositories/SubjectRepository.js";

export class SubjectService {

  constructor() {
    this.subjectRepository = new SubjectRepository();
  }

  async findAll() {
    return await this.subjectRepository.findAll();
  }

  async findById(id) {
    return await this.subjectRepository.findById(id);
  }

  async create(data) {
    if (!data.code || !data.title || !data.hours || !data.teacherId) {
      throw new Error("Tous les champs obligatoires doivent être renseignés");
    }

    return await this.subjectRepository.create({
      code: data.code,
      title: data.title,
      hours: Number(data.hours),
      teacherId: Number(data.teacherId),
      description: data.description || null
    });
  }

  async update(id, data) {
    const subject = await this.findById(id);

    if (!subject) return null;

    return await this.subjectRepository.update(id, {
      code: data.code,
      title: data.title,
      hours: Number(data.hours),
      teacherId: Number(data.teacherId),
      description: data.description || null
    });
  }

  async delete(id) {
    const subject = await this.findById(id);

    if (!subject) return false;

    await this.subjectRepository.delete(id);
    return true;
  }
}
