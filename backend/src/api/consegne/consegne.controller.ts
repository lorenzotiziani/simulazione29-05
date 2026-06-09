import { AuthRequest } from 'src/middleware/auth.middleware';
import { ConsegneService } from './consegne.service';
import { ClientiService } from '../clienti/clienti.service';
import { Response, NextFunction, Request } from 'express';
import { FiltroConsegnaDTO } from './consegne.dto';
import { Stato } from '@prisma/client';


export class ConsegneController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {

      const consegne = await ConsegneService.getAll();

      res.json({
        success: true,
        data: consegne
      });
    }catch (error) {
      next(error);
    }
  }
  
  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const consegna = await ConsegneService.getById(Number(id));

      res.json({
        success: true,
        data: consegna
      });
    }catch (error) {
      next(error);
    }
  }

  static async filtra(req: Request, res: Response, next: NextFunction) {
    try {
      const { clienteId, stato } = req.query as FiltroConsegnaDTO;
      const consegne = await ConsegneService.filtra({ clienteId: Number(clienteId), stato: stato });
      res.json({
        success: true,
        data: consegne
      });
    } catch (error) {
      next(error);
    }
  }

  static async getByClienteId(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const consegna = await ConsegneService.getByClienteId(Number(id));

      res.json({
        success: true,
        data: consegna
      });
    }catch (error) {
      next(error);
    }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { clienteId } = req.body;

      const existing = await ClientiService.getById(clienteId);

      if (!existing) {
        return res.json({
          success: false,
          message: 'Cliente non esistente'
        });
      }
      
      const consegna = await ConsegneService.create(req.body);

      res.json({
        success: true,
        data: consegna
      });
    }catch (error) {
      next(error);
    }
  }

  static async updateById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const consegna = await ConsegneService.updateById(Number(id), req.body);

      res.json({
        success: true,
        data: consegna
      });
    }catch (error) {
      next(error);
    }
  }

  static async deleteById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const existing = await ConsegneService.getById(Number(id));

      if (existing?.stato == Stato.CONSEGNATA) {
        return res.json({
          success: false,
          message: 'Consegna già consegnata, non eliminabile'
        });
      }
      
      await ConsegneService.deleteById(Number(id));

      res.json({
        success: true
      });
    }catch (error) {
      next(error);
    }
  }

  static async updateStatoById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const consegna = await ConsegneService.updateStatusById(Number(id), req.body);

      res.json({
        success: true,
        data: consegna
      });
    }catch (error) {
      next(error);
    }
  }
}