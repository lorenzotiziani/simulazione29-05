import { Response, NextFunction, Request } from 'express';
import { StatisticheDTO } from './statistiche.dto';
import { StatisticheService } from './statistiche.service';

export class StatisticheController {
  static async riepilogo(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = req.query as StatisticheDTO;
      const risultato = await StatisticheService.riepilogo(dto);
      res.json(risultato);
    } catch (error) {
      next(error);
    }
  }
}
