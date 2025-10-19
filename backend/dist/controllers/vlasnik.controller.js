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
            console.log('Primljeno', slike.length, 'slika.');
            console.log(slike);
            const slikeNazivi = slike.map(f => f.filename);
            let vikendica = {
                naziv: req.body.naziv,
                mesto: req.body.mesto,
                opis: req.body.opis,
                cenovnik: { letnjiPeriod: req.body.cenaLetnja, zimskiPeriod: req.body.cenaZimska, },
                telefon: req.body.telefon,
                koordinate: { lat: req.body.lat, lng: req.body.lng },
                vlasnik: req.body.vlasnik,
                slike: slikeNazivi
            };
            new vikendica_1.default(vikendica).save().then(ok => {
                res.json({ message: "Uspešno kreirana vikendica" });
                console.log("Uspesno kreiranje vikendice");
            }).catch(err => {
                console.log("Bezuspesno kreiranje vikendice");
                res.json({ message: "Greška prilikom kreiranja vikendice" });
            });
        };
        this.getVikByVlasnik = (req, res) => {
            let username = req.body.username;
            if (username) {
                vikendica_1.default.find({ vlasnik: username }).then(vikendice => {
                    console.log(vikendice);
                    res.json(vikendice);
                }).catch(err => {
                    console.log(err);
                    res.json([]);
                });
            }
        };
        this.getAllVik = (req, res) => {
            vikendica_1.default.find({}).then(vikendice => {
                console.log(vikendice);
                res.json(vikendice);
            }).catch(err => {
                console.log(err);
                res.json([]);
            });
        };
    }
}
exports.VlasnikController = VlasnikController;
