"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RezervacijaController = void 0;
const rezervacija_1 = __importDefault(require("../models/rezervacija"));
class RezervacijaController {
    constructor() {
        this.rezervacija = (req, res) => {
            console.log(req.body);
            let rezervacija = {
                start: new Date(req.body.start),
                end: new Date(req.body.end),
                odrasli: req.body.odrasli,
                deca: req.body.deca,
                opis: req.body.opis,
                turista: req.body.turista,
                vikendica: req.body.vikendica,
                ukupnaCena: req.body.ukupnaCena,
                vlasnik: req.body.vlasnik,
                status: "naCekanju"
            };
            new rezervacija_1.default(rezervacija).save().then(ok => {
                res.json({ message: "Uspešno slanje zahteva za rezervaciju" });
            }).catch(err => {
                res.json({ message: "Neuspešno slanje zahteva za rezervaciju" });
            });
        };
        this.dohvatiMojeAktuelneRez = (req, res) => {
            const danas = new Date();
            rezervacija_1.default.find({ turista: req.body.turista, status: 'prihvacena', end: { $gte: danas } }).then(rezervacije => {
                console.log(rezervacije);
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.dohvatiNeobradjeneRezervacije = (req, res) => {
            const danas = new Date();
            rezervacija_1.default.find({
                vlasnik: req.body.vlasnikUsername,
                status: 'naCekanju',
                start: { $gte: danas }
            })
                .sort({ datumKreiranja: -1 })
                .then(rezervacije => {
                console.log(rezervacije);
                res.json(rezervacije);
            })
                .catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.prihvatiRezervaciju = (req, res) => {
            rezervacija_1.default.updateOne({ _id: req.body._id }, { status: 'prihvacena' }).then(ok => {
                res.json({ message: "Uspešno prihvaćena" });
            }).catch(err => {
                res.json({ message: 'Nije uspelo prihvatanje rezervacije' });
            });
        };
        this.odbijRezervaciju = (req, res) => {
            rezervacija_1.default.updateOne({ _id: req.body._id }, { status: 'odbijena', odbijenica: req.body.odbijenica }).then(ok => {
                res.json({ message: "Uspešno odbijena" });
            }).catch(err => {
                res.json({ message: 'Nije uspelo odbijanje rezervacije' });
            });
        };
        this.otkaziRezervaciju = (req, res) => {
            rezervacija_1.default.updateOne({ _id: req.body._id }, { status: 'otkazana' }).then(ok => {
                res.json({ message: "Uspešno otkazana" });
            }).catch(err => {
                res.json({ message: 'Nije uspelo otkazivanje rezervacije' });
            });
        };
    }
}
exports.RezervacijaController = RezervacijaController;
