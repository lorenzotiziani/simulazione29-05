import * as z from 'zod';

export const idRequirements = z.object({
  params: z.object({
    id: z.coerce
      .number('L\'id deve essere un numero')
      .int('L\'id deve essere un intero')
      .positive('L\'id deve essere positivo'),
  }),
});

export type IdRequirementsDTO = z.infer<typeof idRequirements>['params'];