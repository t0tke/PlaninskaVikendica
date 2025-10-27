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
            rezervacija_1.default.findOne({
                vikendica: rezervacija.vikendica,
                status: "prihvacena",
                $or: [
                    { start: { $lt: rezervacija.end }, end: { $gt: rezervacija.start } },
                ],
            }).then((postojeca) => {
                if (postojeca) {
                    return res.json({ message: "Vikendica je već rezervisana u izabranom periodu. Izaberite druge datume.", });
                }
                new rezervacija_1.default(rezervacija).save().then(() => res.json({ message: "Uspešno slanje zahteva za rezervaciju", })).catch((err) => {
                    console.error(err);
                    res.json({
                        message: "Neuspešno slanje zahteva za rezervaciju",
                    });
                });
            }).catch((err) => {
                console.error(err);
                res.json({
                    message: "Greška pri proveri rezervacija",
                });
            });
        };
        this.dohvatiMojeAktuelneRez = (req, res) => {
            const danas = new Date();
            rezervacija_1.default.find({ turista: req.body.turista, status: 'prihvacena', end: { $gte: danas } }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.dohvatiMojeOdbijeneRezervacije = (req, res) => {
            rezervacija_1.default.find({ turista: req.body.turista, status: 'odbijena' }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.dohvatiMojeRezervacije = (req, res) => {
            rezervacija_1.default.find({ vlasnik: req.body.vlasnikUsername }).then(rezervacije => {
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
        this.getRezervationLast24h = (req, res) => {
            const danas = new Date();
            const pre24h = new Date(danas.getTime() - 24 * 60 * 60 * 1000);
            rezervacija_1.default.find({
                datumKreiranja: { $gte: pre24h }
            }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.getRezervationLast7d = (req, res) => {
            const danas = new Date();
            const pre7d = new Date(danas.getTime() - 7 * 24 * 60 * 60 * 1000);
            rezervacija_1.default.find({
                datumKreiranja: { $gte: pre7d }
            }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.getRezervationLast30d = (req, res) => {
            const danas = new Date();
            const pre30d = new Date(danas.getTime() - 30 * 24 * 60 * 60 * 1000);
            rezervacija_1.default.find({
                datumKreiranja: { $gte: pre30d }
            }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.getFinishedRezervation = (req, res) => {
            //console.log(req.body.turista);
            const danas = new Date();
            rezervacija_1.default.find({
                turista: req.body.turista,
                end: { $lt: danas }
            }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.addOcena = (req, res) => {
            let ocenica = { korisnik: req.body.korisnik, ocena: req.body.ocena, komentar: req.body.komentar, datum: new Date() };
            rezervacija_1.default.updateOne({ _id: req.body._id }, { ocena: ocenica }).then(ok => {
                //console.log("USEPSAN UPDATE");
                res.json(1);
            }).catch(err => {
                res.json(-1);
            });
        };
        this.dohvatiPrihvaceneRezervacijebyVikendica = (req, res) => {
            let vikendicaId = req.body._id;
            rezervacija_1.default.find({ vikendica: vikendicaId, status: 'prihvacena' }).then(rezervacije => {
                res.json(rezervacije);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
    }
}
exports.RezervacijaController = RezervacijaController;
