import * as z from "zod";

export const StatoEnum = z.enum(
  ["DA_RITIRARE", "IN_DEPOSITO", "IN_CONSEGNA", "CONSEGNATA", "IN_GIACENZA"],
  { error: "Stato non valido" }
);

export const createConsegnaSchema = z.object({
  body: z.object({
    clienteId: z
      .number("Il cliente è obbligatorio")
      .int()
      .positive("clienteId non valido"),
    
    dataRitiro: z
      .string("La data di ritiro è obbligatoria")
      .date("Formato data non valido (atteso YYYY-MM-DD)"),
  }),
});

export const updateConsegnaSchema = z.object({
  body: z
    .object({
      clienteId: z.number().int().positive("clienteId non valido").optional(),

      dataRitiro: z
        .string()
        .date("Formato data non valido (atteso YYYY-MM-DD)")
        .optional(),

      dataConsegna: z
        .string()
        .date("Formato data non valido (atteso YYYY-MM-DD)")
        .nullable()
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "Almeno un campo deve essere presente per la modifica",
    })
    .refine(
      (data) => {
        if (data.dataRitiro && data.dataConsegna) {
          return new Date(data.dataConsegna) >= new Date(data.dataRitiro);
        }
        return true;
      },
      { message: "La data di consegna non può essere precedente alla data di ritiro" }
    ),
});

export const updateStatoConsegnaSchema = z.object({
  body: z
    .object({
      stato: StatoEnum,
      dataConsegna: z
        .string()
        .date("Formato data non valido (atteso YYYY-MM-DD)")
        .nullable()
        .optional(),
    })
    .refine(
      (data) => {
        if (data.stato === "CONSEGNATA") {
          return !!data.dataConsegna;
        }
        return true;
      },
      { message: "La data di consegna è obbligatoria quando lo stato è CONSEGNATA" }
    ),
});

export const filtroConsegnaSchema = z.object({
  params: z.object({
    clienteId: z.coerce.number().int().optional(),
    stato: StatoEnum.optional(),
  }),
});

export type FiltroConsegnaDTO       = z.infer<typeof filtroConsegnaSchema>["params"];
export type ConsegnaCreateDTO       = z.infer<typeof createConsegnaSchema>["body"];
export type ConsegnaUpdateDTO       = z.infer<typeof updateConsegnaSchema>["body"];
export type StatoConsegnaUpdateDTO  = z.infer<typeof updateStatoConsegnaSchema>["body"];
