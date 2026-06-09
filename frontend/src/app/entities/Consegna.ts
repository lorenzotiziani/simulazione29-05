export type Consegna = {
  id: number;
  chiaveConsegna: string;
  clienteId: number;
  dataRitiro: string;
  dataConsegna: string | null;
  stato: string;
}