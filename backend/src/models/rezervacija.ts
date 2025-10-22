import mongoose from "mongoose";

const Schema = mongoose.Schema;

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
    korisnik: { type: String }, 
    ocena: { type: Number, min: 1, max: 5 },
    komentar: { type: String },
    datum: { type: Date }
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
  versionKey: false 
});

export default mongoose.model("Rezervacija", RezervacijaSchema, "rezervacije");
