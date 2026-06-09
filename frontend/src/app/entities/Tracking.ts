export type Tracking = {
  chiaveConsegna: string;
  dataRitiro: Date;
  
}
export type TrackingResponse = {
  stato: string;               
  dataRitiro: string;          
  dataConsegna: string | null;
}