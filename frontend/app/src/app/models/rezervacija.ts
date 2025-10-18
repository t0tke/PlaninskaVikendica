export class Rezervacija {
  _id?: string;
  vikendica: string = "";
  turista: string = "";
  vlasnik: string = "";

  datumPocetka: Date = new Date();
  datumKraja: Date = new Date();

  brojOdraslih: number = 0;
  brojDece: number = 0;

  ukupnaCena: number = 0;
  brojKartice: string = "";
  dodatniZahtevi: string = "";

  status: "naCekanju" | "prihvacena" | "odbijena" | "zavrsena" | "otkazana" = "naCekanju";

  komentarVlasnika?: string;
  komentarTuriste?: string;
  ocenaTuriste?: number;

  datumRezervacije: Date = new Date();
}
