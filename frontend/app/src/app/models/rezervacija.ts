export class Rezervacija {
  _id?: string;
  vikendica: string = "";     
  turista: string = "";       
  vlasnik: string = "";       

  start: Date = new Date();  
  end: Date = new Date();     
  odrasli: number = 1;
  deca: number = 0;
  opis: string = "";

  status: "naCekanju" | "prihvacena" | "odbijena" | "otkazana" = "naCekanju";
  odbijenica?: string;

  ocena?: number;
  komentar?: string;
  ukupnaCena?: number;

  datumKreiranja: Date = new Date();
}
