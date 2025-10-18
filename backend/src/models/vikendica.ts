import mongoose from 'mongoose'

const vikendicaSchema = new mongoose.Schema(
    {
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
    }
);

export default mongoose.model('VikendicaModel', vikendicaSchema, 'vikendice');
