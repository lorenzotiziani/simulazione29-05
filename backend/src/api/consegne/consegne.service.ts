import { prisma } from "../../config/prisma";
import { Consegna } from "@prisma/client";
import { randomUUID } from "crypto";
import { FiltroConsegnaDTO } from "./consegne.dto";


function generaChiaveConsegna(): string {
  const anno = new Date().getFullYear();
  const unique = randomUUID().split("-")[0].toUpperCase();
  return `TRK-${anno}-${unique}`;
}

export class ConsegneService {
  static async getAll(): Promise<Consegna[]> {
    return await prisma.consegna.findMany();
  }

  static async getById(id: number) {
    return await prisma.consegna.findUnique({
      where: { id },
    });
  }

  static async filtra({ clienteId, stato }: FiltroConsegnaDTO): Promise<Consegna[]> {
    const where: any = {};
    if (clienteId) {
      where.clienteId = clienteId;
    }
  
    if (stato) {
      where.stato = stato;
    }
  
    return await prisma.consegna.findMany({
      where,
    });
  }

  static async getByClienteId(clienteId: number): Promise<Consegna[]> {
    return await prisma.consegna.findMany({
      where: { clienteId },
    });
  }

  static async create(data: Consegna) {
    return await prisma.consegna.create({
      data: {
        chiaveConsegna: generaChiaveConsegna(),
        clienteId: data.clienteId,
        dataRitiro: new Date(data.dataRitiro),
      },
    });
  }

  static async updateById(id: number, data: any): Promise<Consegna> {
    const payload: any = {};
  
    if (data.clienteId)    payload.clienteId    = data.clienteId;
    if (data.dataRitiro)   payload.dataRitiro   = new Date(data.dataRitiro).toISOString();
    if (data.dataConsegna) payload.dataConsegna = new Date(data.dataConsegna).toISOString();
  
    return await prisma.consegna.update({
      where: { id },
      data: payload,
    });
  }

  static async updateStatusById(id: number, data: any): Promise<Consegna> {
    const payload: any = { stato: data.stato };
  
    if (data.dataConsegna) {
      payload.dataConsegna = new Date(data.dataConsegna).toISOString();
    }
  
    return await prisma.consegna.update({
      where: { id },
      data: payload,
    });
  }

  static async deleteById(id: number) {
    return await prisma.consegna.delete({
      where: { id: id },
    });
  }
}
