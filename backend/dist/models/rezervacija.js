"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
const RezervacijaSchema = new Schema({
    vikendica: {
        type: String,
        required: true
    },
    turista: {
        type: String,
        required: true
    },
    vlasnik: {
        type: String,
        required: true
    },
    start: {
        type: Date,
        required: true
    },
    end: {
        type: Date,
        required: true
    },
    odrasli: {
        type: Number,
        required: true,
        min: 1
    },
    deca: {
        type: Number,
        default: 0,
        min: 0
    },
    opis: {
        type: String,
        maxlength: 500,
        default: ""
    },
    status: {
        type: String,
        enum: ["naCekanju", "prihvacena", "odbijena", "otkazana"],
        default: "naCekanju"
    },
    odbijenica: {
        type: String,
        default: ""
    },
    ocena: {
        type: Number,
        min: 1,
        max: 5
    },
    komentar: {
        type: String,
        default: ""
    },
    ukupnaCena: {
        type: Number,
        default: 0
    },
    datumKreiranja: {
        type: Date,
        default: Date.now
    }
}, {
    versionKey: false // da ne dodaje "__v" polje u bazu
});
exports.default = mongoose_1.default.model("Rezervacija", RezervacijaSchema, "rezervacije");
