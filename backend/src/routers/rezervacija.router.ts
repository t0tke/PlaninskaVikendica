import express from 'express'
import upload from '../config/upload';
import { RezervacijaController } from '../controllers/rezervacija.controller';

const rezervacijaRouter = express.Router()

rezervacijaRouter.route('').post(
    (req, res)=>new RezervacijaController().rezervacija(req, res)
)

rezervacijaRouter.route('/dohvatiMojeAktuelneRez').post(
    (req, res)=>new RezervacijaController().dohvatiMojeAktuelneRez(req, res)
)

rezervacijaRouter.route('/dohvatiNeobradjeneRezervacije').post(
    (req, res)=>new RezervacijaController().dohvatiNeobradjeneRezervacije(req, res)
)

rezervacijaRouter.route('/prihvati').post(
    (req, res)=>new RezervacijaController().prihvatiRezervaciju(req, res)
)

rezervacijaRouter.route('/odbij').post(
    (req, res)=>new RezervacijaController().odbijRezervaciju(req, res)
)

rezervacijaRouter.route('/otkazi').post(
    (req, res)=>new RezervacijaController().otkaziRezervaciju(req, res)
)


export default rezervacijaRouter;