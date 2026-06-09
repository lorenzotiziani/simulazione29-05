import * as z from "zod";
import { StatoEnum } from "../consegne/consegne.dto";

export const statisticheSchema = z.object({
  query: z.object({
    dal:   z.string().date("Formato data non valido (atteso YYYY-MM-DD)"),
    al:    z.string().date("Formato data non valido (atteso YYYY-MM-DD)"),
    stato: StatoEnum.optional(),
  }).refine(
    (data) => new Date(data.dal) <= new Date(data.al),
    { message: "La data 'dal' non può essere successiva alla data 'al'" }
  ),
});

export type StatisticheDTO  = z.infer<typeof statisticheSchema>["query"];