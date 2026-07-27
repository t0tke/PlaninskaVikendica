# Planinska vikendica

![Planinska vikendica](frontend/app/src/assets/Logo.svg)

**Planinska vikendica** je full-stack veb aplikacija za pregled, oglašavanje i rezervaciju planinskih vikendica. Sistem podržava različite tipove korisnika — turiste, vlasnike vikendica i administratore — sa funkcionalnostima prilagođenim svakoj ulozi.

Projekat je razvijen u okviru predmeta **Programiranje internet aplikacija** na Elektrotehničkom fakultetu Univerziteta u Beogradu.

## Funkcionalnosti

### Gost

- pregled dostupnih vikendica;
- pretraga po nazivu i mestu;
- sortiranje rezultata;
- registracija turista i vlasnika;
- prijavljivanje na sistem.

### Turista

- pregled detalja vikendice, galerije fotografija i lokacije na mapi;
- slanje zahteva za rezervaciju za izabrani period;
- obračun ukupne cene boravka;
- pregled aktuelnih, završenih i odbijenih rezervacija;
- otkazivanje rezervacije;
- ocenjivanje vikendice i ostavljanje komentara nakon boravka;
- pregled i izmena ličnog profila.

### Vlasnik

- dodavanje, izmena i brisanje sopstvenih vikendica;
- postavljanje galerije fotografija, cenovnika i lokacije;
- prihvatanje ili odbijanje zahteva za rezervaciju;
- pregled svih rezervacija;
- kalendarski prikaz zauzetosti vikendica;
- statistički prikaz rezervacija po mesecima i danima;
- pregled i izmena ličnog profila.

### Administrator

- odobravanje i odbijanje novih registracija;
- pregled, izmena, aktiviranje, deaktiviranje i brisanje korisnika;
- pregled vikendica;
- privremeno blokiranje vikendica sa uzastopnim lošim ocenama;
- administrativna izmena korisničkih podataka i lozinki.

## Tehnologije

### Frontend

- Angular 18
- TypeScript
- Angular Material
- Bootstrap 5
- Leaflet
- FullCalendar
- Chart.js
- RxJS

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- Multer
- bcrypt

## Organizacija projekta

```text
PlaninskaVikendica/
├── backend/
│   ├── src/
│   │   ├── config/          # Podešavanje otpremanja datoteka
│   │   ├── controllers/     # Poslovna logika aplikacije
│   │   ├── models/          # Mongoose modeli
│   │   ├── routers/         # Express rute
│   │   └── server.ts        # Pokretanje servera i povezivanje sa bazom
│   ├── uploads/             # Profilne slike i slike vikendica
│   └── package.json
└── frontend/
    └── app/
        ├── src/app/
        │   ├── admin/       # Administratorske stranice
        │   ├── turista/     # Funkcionalnosti za turiste
        │   ├── vlasnik/     # Funkcionalnosti za vlasnike
        │   ├── services/    # Komunikacija sa backendom
        │   └── models/      # Klijentski modeli podataka
        └── package.json
```

## Preduslovi

Za lokalno pokretanje potrebni su:

- [Node.js](https://nodejs.org/) i npm;
- [MongoDB Community Server](https://www.mongodb.com/try/download/community);
- Angular CLI 18, opciono instaliran globalno:

```bash
npm install -g @angular/cli@18
```

## Pokretanje aplikacije

### 1. Kloniranje repozitorijuma

```bash
git clone https://github.com/t0tke/PlaninskaVikendica.git
cd PlaninskaVikendica
```

### 2. Pokretanje MongoDB baze

Pokrenuti lokalni MongoDB servis. Backend se povezuje na:

```text
mongodb://127.0.0.1:27017/planinska_vikendica
```

Baza i kolekcije biće formirane prilikom prvog upisa podataka.

### 3. Pokretanje backenda

```bash
cd backend
npm install
npm install bcrypt multer
npm install --save-dev @types/multer
npm run build
npm start
```

Backend je dostupan na adresi:

```text
http://localhost:4000
```

### 4. Pokretanje frontenda

U novom terminalu:

```bash
cd frontend/app
npm install
npm install chart.js
npm start
```

Aplikacija je dostupna na adresi:

```text
http://localhost:4200
```

## Model podataka

Aplikacija koristi tri glavne MongoDB kolekcije:

| Kolekcija | Namena |
| --- | --- |
| `users` | korisnički nalozi, uloge, kontakt podaci i status registracije |
| `vikendice` | podaci o vikendicama, cenovnici, fotografije, lokacije i ocene |
| `rezervacije` | termini, gosti, cena, status zahteva i ocena boravka |

Status rezervacije može biti: `naCekanju`, `prihvacena`, `odbijena` ili `otkazana`.

## API

Glavne grupe REST ruta su:

| Putanja | Opis |
| --- | --- |
| `/users` | prijava, registracija, profil i administracija korisnika |
| `/vikendica` | kreiranje, pregled, izmena, brisanje i ocenjivanje vikendica |
| `/rezervacija` | kreiranje i obrada rezervacija, istorija i statistika |
| `/uploads` | pristup otpremljenim slikama |

## Napomena

Frontend očekuje backend na adresi `http://localhost:4000`, dok backend očekuje lokalnu MongoDB bazu na podrazumevanoj adresi i portu. Za korišćenje drugih adresa potrebno je izmeniti URL-ove u Angular servisima i MongoDB konekcioni string u `backend/src/server.ts`.

## Autor

[Mihailo Todorović](https://github.com/t0tke)
