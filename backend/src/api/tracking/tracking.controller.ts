import { TrackingService } from './tracking.service';
import { Response, NextFunction, Request } from 'express';
import { TrackingDTO } from './tracking.dto';

export class TrackingController {
  static async cerca(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = req.body as TrackingDTO;
      const risultato = await TrackingService.cerca(dto);

      if (!risultato) {
        res.status(404).json({ message: "Consegna non trovata" });
        return;
      }

      res.json(risultato);
    } catch (error) {
      next(error);
    }
  }
}