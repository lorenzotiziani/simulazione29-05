
import { ClientiService } from './clienti.service';
import { Response, NextFunction } from 'express';
import { AuthRequest } from 'src/middleware/auth.middleware';
import { ConsegneService } from '../consegne/consegne.service';

export class ClientiController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {      
      const clienti = await ClientiService.getAll();

      res.json({
        success: true,
        data: clienti
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params!.id);
      const cliente = await ClientiService.getById(id);

      res.json({
        success: true,
        data: cliente
      });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const cliente = await ClientiService.create(req.body);

      res.json({
        success: true,
        data: cliente
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params!.id);
      const cliente = await ClientiService.updateById(id, req.body);

      res.json({
        success: true,
        data: cliente
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params!.id);

      const linkedConsegna = await ConsegneService.getByClienteId(id);
      
      if (linkedConsegna.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete cliente with linked consegne'
        });
      }

      await ClientiService.deleteById(id);

      res.json({
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
}