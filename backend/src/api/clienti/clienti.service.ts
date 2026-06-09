import { prisma } from '../../config/prisma'
import { Cliente } from '@prisma/client'

export class ClientiService{
  static async getAll(): Promise<Cliente[]> {
    return await prisma.cliente.findMany();
  }

  static async getById(id: number): Promise<Cliente | null> {
    return await prisma.cliente.findUnique({
      where: { id: id }
    });
  }

  static async create(cliente: Cliente): Promise<Cliente> {
    return await prisma.cliente.create({
      data: cliente
    });
  }

  static async updateById(id: number, cliente: Cliente): Promise<Cliente | null> {
    return await prisma.cliente.update({
      where: { id: id }, data: cliente
    });
  }

  static async deleteById(id: number): Promise<Cliente | null> {
    return await prisma.cliente.delete({
      where: { id: id }
    });
  }
  
}