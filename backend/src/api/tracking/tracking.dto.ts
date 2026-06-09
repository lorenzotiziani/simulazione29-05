import * as z from "zod";

export const trackingSchema = z.object({
  body: z.object({
    chiaveConsegna: z
      .string("La chiave di tracking è obbligatoria")
      .trim()
      .min(1, "La chiave di tracking non può essere vuota"),

    dataRitiro: z
      .string("La data di ritiro è obbligatoria")
      .date("Formato data non valido (atteso YYYY-MM-DD)"),
  }),
});

export type TrackingDTO = z.infer<typeof trackingSchema>["body"];
