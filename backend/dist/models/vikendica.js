"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const vikendicaSchema = new mongoose_1.default.Schema({
    naziv: String,
    mesto: String,
    opis: String,
    usluge: String,
    cenovnik: {
        letnjiPeriod: Number,
        zimskiPeriod: Number
    },
    telefon: String,
    koordinate: {
        lat: Number,
        lng: Number
    },
    galerijaSlika: [String],
    vlasnik: String,
    ocene: [
        {
            korisnik: String,
            ocena: Number,
            komentar: String,
            datum: Date
        }
    ],
    prosecnaOcena: Number,
    rezervacije: [String],
    aktivna: {
        type: Boolean,
        default: true
    },
    blokiranaDo: Date,
    datumDodavanja: {
        type: Date,
        default: Date.now
    }
});
exports.default = mongoose_1.default.model('VikendicaModel', vikendicaSchema, 'vikendice');
