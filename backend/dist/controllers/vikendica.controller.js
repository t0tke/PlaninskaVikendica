"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VikendicaController = void 0;
const vikendica_1 = __importDefault(require("../models/vikendica"));
const fs_1 = __importDefault(require("fs"));
class VikendicaController {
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
        this.getVikById = (req, res) => {
            let id = req.body._id;
            //console.log(id)
            if (id) {
                vikendica_1.default.findOne({ _id: id }).then(vikendica => {
                    //console.log(vikendica)
                    res.json(vikendica);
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
            let id = req.body._id;
            vikendica_1.default.deleteOne({ _id: id }).then(ok => {
                //console.log("Uspešno obrisan");
                res.json({ message: "Uspešno obrisan" });
            }).catch(err => {
                res.json({ message: "Bezuspešno obrisan" });
            });
        };
        this.updateVik = (req, res) => {
            //console.log('BODY:', req.body);
            //console.log('FILES:', req.files);
            let obrisaneSlike = req.body.obrisaneSlike;
            let _id = req.body._id;
            let obrisane = [];
            try {
                obrisane = JSON.parse(obrisaneSlike || '[]');
            }
            catch (e) {
                console.log('obrisaneSlike nije validan JSON');
            }
            const files = req.files;
            const noveSlike = files.map((f) => f.filename);
            vikendica_1.default.findOne({ _id: _id })
                .then(vik => {
                if (!vik) {
                    res.json({ message: 'Vikendica nije pronađena.' });
                    return;
                }
                vik.naziv = req.body.naziv;
                vik.mesto = req.body.mesto;
                vik.opis = req.body.opis;
                if (vik.cenovnik) {
                    vik.cenovnik.letnjiPeriod = Number(req.body.cenaLetnja);
                    vik.cenovnik.zimskiPeriod = Number(req.body.cenaZimska);
                }
                vik.telefon = req.body.telefon;
                vik.koordinate = { lat: Number(req.body.lat), lng: Number(req.body.lng) };
                if (obrisane.length > 0) {
                    vik.galerijaSlika = vik.galerijaSlika.filter(s => !obrisane.includes(s));
                    obrisane.forEach(s => {
                        fs_1.default.unlink(`./uploads/${s}`, err => {
                            if (err)
                                console.log('Greška pri brisanju slike:', s);
                        });
                    });
                }
                if (noveSlike.length > 0) {
                    vik.galerijaSlika.push(...noveSlike);
                }
                vik.save()
                    .then(() => {
                    //console.log('Vikendica uspešno ažurirana')
                    res.json({ message: 'Vikendica uspešno ažurirana' });
                })
                    .catch(err => {
                    console.log(err);
                    res.json({ message: 'Greška pri čuvanju vikendice' });
                });
            })
                .catch(err => {
                console.log(err);
                res.json({ message: 'Greška pri pronalaženju vikendice' });
            });
        };
        this.addOcena = (req, res) => {
            let ocenica = { korisnik: req.body.korisnik, ocena: req.body.ocena, komentar: req.body.komentar, datum: new Date() };
            vikendica_1.default.updateOne({ _id: req.body._id }, { $push: { ocene: ocenica } }).then(ok => {
                //console.log("USEPSAN UPDATE")
                res.json(1);
            }).catch(err => {
                res.json(-1);
            });
        };
        this.dohvatiSveNeblokirane = (req, res) => {
            const today = new Date();
            vikendica_1.default.find({
                $or: [
                    { blokiranaDo: { $exists: false } },
                    { blokiranaDo: { $lte: today } }
                ]
            })
                .then(vikendice => {
                res.json(vikendice);
            })
                .catch(err => {
                res.json([]);
            });
        };
        this.blokirajNa48h = (req, res) => {
            vikendica_1.default.updateOne({ _id: req.body._id }, { blokiranaDo: req.body.blokiranaDo }).then(ok => {
                //console.log("USEPSAN BLOK")
                res.json(1);
            }).catch(err => {
                res.json(-1);
            });
        };
    }
}
exports.VikendicaController = VikendicaController;
