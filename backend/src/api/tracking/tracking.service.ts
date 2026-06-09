import { prisma } from "../../config/prisma";
import { TrackingDTO } from "./tracking.dto";


export class TrackingService {
  static async cerca(dto: TrackingDTO) {
    const consegna = await prisma.consegna.findFirst({
      where: {
        chiaveConsegna: dto.chiaveConsegna,
        dataRitiro: {
          gte: new Date(`${dto.dataRitiro}T00:00:00.000Z`),
          lte: new Date(`${dto.dataRitiro}T23:59:59.999Z`),
        },
      },
      // nessun dato anagrafico del cliente
      select: {
        stato:         true,
        dataRitiro:    true,
        dataConsegna:  true,
      },
    });
  
    return consegna ?? null;
  }

}
