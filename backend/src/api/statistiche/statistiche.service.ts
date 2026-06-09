import { prisma } from "../../config/prisma";
import { StatisticheDTO } from "./statistiche.dto";

export class StatisticheService {
  static async riepilogo(dto: StatisticheDTO) {
    const where = {
      dataRitiro: {
        gte: new Date(`${dto.dal}T00:00:00.000Z`),
        lte: new Date(`${dto.al}T23:59:59.999Z`),
      },
      ...(dto.stato && { stato: dto.stato }),
    };
  
    const consegne = await prisma.consegna.findMany({
      where,
      select: {
        id: true,
        stato: true,
        dataRitiro: true,
        dataConsegna: true,
      },
    });
  
    const numeroConsegne = consegne.length;
  
    const concluse = consegne.filter(
      (c) => c.stato === "CONSEGNATA" && c.dataConsegna
    );
  
    const tempoMedioConsegnaOre =
      concluse.length > 0
        ? concluse.reduce((acc, c) => {
          const diffMs =
            c.dataConsegna!.getTime() - c.dataRitiro.getTime();
          return acc + diffMs / (1000 * 60 * 60);
        }, 0) / concluse.length
        : null;
  
    return {
      dal: dto.dal,
      al: dto.al,
      stato: dto.stato ?? "TUTTI",
      numeroConsegne,
      tempoMedioConsegnaOre:
        tempoMedioConsegnaOre !== null
          ? Math.round(tempoMedioConsegnaOre * 10) / 10
          : null,
      consegne: consegne
    };
  }
}