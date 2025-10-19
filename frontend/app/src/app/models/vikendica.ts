export class Vikendica {
  _id?: string;
  naziv: string = "";             
  mesto: string = "";             
  opis: string = "";              
  usluge:String="";          

  cenovnik = {                    
    letnjiPeriod: 0,             
    zimskiPeriod: 0               
  };

  telefon: string = "";          
  koordinate = {                  
    lat: 0,
    lng: 0
  };

  galerijaSlika: string[] = [];   
  vlasnik: string = "";           

  ocene: {                        
    korisnik: string;
    ocena: number;
    komentar: string;
    datum: Date;
  }[] = [];

  prosecnaOcena: number = 0;     
  rezervacije: string[] = [];    

  aktivna: boolean = true;        
  blokiranaDo?: Date;             
  datumDodavanja: Date = new Date(); 
}