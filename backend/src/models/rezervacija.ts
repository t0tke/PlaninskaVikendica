import mongoose from 'mongoose'

const rezervacijaSchema = new mongoose.Schema(
    {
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
    }
);

export default mongoose.model('RezervacijaModel', rezervacijaSchema, 'rezervacije');
