"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const rezervacijaSchema = new mongoose_1.default.Schema({
    vikendica: String,
    turista: String,
    vlasnik: String,
    datumPocetka: Date,
    datumKraja: Date,
    brojOdraslih: Number,
    brojDece: Number,
    ukupnaCena: Number,
    brojKartice: String,
    dodatniZahtevi: String,
    status: {
        type: String,
        enum: ["naCekanju", "prihvacena", "odbijena", "zavrsena", "otkazana"],
        default: "naCekanju"
    },
    komentarVlasnika: String,
    komentarTuriste: String,
    ocenaTuriste: Number,
    datumRezervacije: {
        type: Date,
        default: Date.now
    }
});
exports.default = mongoose_1.default.model('RezervacijaModel', rezervacijaSchema, 'rezervacije');
