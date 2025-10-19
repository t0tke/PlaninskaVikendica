"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VlasnikController = void 0;
const vikendica_1 = __importDefault(require("../models/vikendica"));
class VlasnikController {
    constructor() {
        this.createVik = (req, res) => {
            const slike = req.files ? req.files : [];
            //console.log('Primljeno', slike.length, 'slika.');
            //console.log(slike)
            const slikeNazivi = slike.map(f => f.filename);
            let vikendica = {
                naziv: req.body.naziv,
                mesto: req.body.mesto,
                opis: req.body.opis,
                cenovnik: { letnjiPeriod: req.body.cenaLetnja, zimskiPeriod: req.body.cenaZimska, },
                telefon: req.body.telefon,
                koordinate: { lat: req.body.lat, lng: req.body.lng },
                vlasnik: req.body.vlasnik,
                galerijaSlika: slikeNazivi
            };
            new vikendica_1.default(vikendica).save().then(ok => {
                res.json({ message: "Uspešno kreirana vikendica" });
            }).catch(err => {
                console.log("Bezuspesno kreiranje vikendice");
                res.json({ message: "Greška prilikom kreiranja vikendice" });
            });
        };
        this.getVikByVlasnik = (req, res) => {
            let username = req.body.username;
            if (username) {
                vikendica_1.default.find({ vlasnik: username }).then(vikendice => {
                    res.json(vikendice);
                }).catch(err => {
                    console.log(err);
                    res.json([]);
                });
            }
        };
        this.getAllVik = (req, res) => {
            vikendica_1.default.find({}).then(vikendice => {
                res.json(vikendice);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
        this.deleteVik = (req, res) => {
            console.log("TU SAM");
            let id = req.body._id;
            vikendica_1.default.deleteOne({ _id: id }).then(ok => {
                console.log("Uspešno obrisan");
                res.json({ message: "Uspešno obrisan" });
            }).catch(err => {
                res.json({ message: "Bezuspešno obrisan" });
            });
        };
    }
}
exports.VlasnikController = VlasnikController;
