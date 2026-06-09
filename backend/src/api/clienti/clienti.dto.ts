import * as z from 'zod';

export const createClienteSchema = z.object({
  body: z.object({
    nominativo: z
      .string('Il nominativo è obbligatorio')
      .trim()
      .min(1, 'Il nominativo non può essere vuoto'),

    via: z
      .string('La via è obbligatoria')
      .trim()
      .min(1, 'La via non può essere vuota'),

    comune: z
      .string('Il comune è obbligatorio')
      .trim()
      .min(1, 'Il comune non può essere vuoto'),

    provincia: z
      .string('La provincia è obbligatoria')
      .trim()
      .length(2, 'La provincia deve essere una sigla di 2 lettere')
      .toUpperCase(),

    telefono: z
      .string()
      .trim()
      .regex(/^[\d\s\+\-\(\)]{6,20}$/, 'Numero di telefono non valido')
      .optional()
      .or(z.literal('')),

    email: z
      .string()
      .trim()
      .email('Formato email non valido')
      .optional()
      .or(z.literal('')),

    note: z
      .string()
      .trim()
      .optional()
      .or(z.literal('')),
  }),
});

export const updateClienteSchema = z.object({
  body: z.object({
    nominativo: z.string().trim().min(1, 'Il nominativo non può essere vuoto').optional(),
    via:        z.string().trim().min(1, 'La via non può essere vuota').optional(),
    comune:     z.string().trim().min(1, 'Il comune non può essere vuoto').optional(),
    provincia:  z.string().trim().length(2, 'Sigla provincia non valida').toUpperCase().optional(),
    telefono:   z.string().trim().regex(/^[\d\s\+\-\(\)]{6,20}$/, 'Telefono non valido').optional().or(z.literal('')),
    email:      z.string().trim().email('Formato email non valido').optional().or(z.literal('')),
    note:       z.string().trim().optional().or(z.literal('')),
  }).refine(
    (data) => Object.keys(data).length > 0,
    { message: 'Almeno un campo deve essere presente per la modifica' }
  ),
});



export type ClienteCreateDTO  = z.infer<typeof createClienteSchema>['body'];
export type ClienteUpdateDTO  = z.infer<typeof updateClienteSchema>['body'];
