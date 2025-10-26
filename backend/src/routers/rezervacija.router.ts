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

rezervacijaRouter.route('/getRezervationLast24h').get(
    (req, res)=>new RezervacijaController().getRezervationLast24h(req, res)
)

rezervacijaRouter.route('/getRezervationLast7d').get(
    (req, res)=>new RezervacijaController().getRezervationLast7d(req, res)
)

rezervacijaRouter.route('/getRezervationLast30d').get(
    (req, res)=>new RezervacijaController().getRezervationLast30d(req, res)
)

rezervacijaRouter.route('/getFinishedRezervation').post(
    (req, res)=>new RezervacijaController().getFinishedRezervation(req, res)
)

rezervacijaRouter.route('/addOcena').post(
    (req, res)=>new RezervacijaController().addOcena(req, res)
)

rezervacijaRouter.route('/dohvatiPrihvaceneRezervacijebyVikendica').post(
    (req, res)=>new RezervacijaController().dohvatiPrihvaceneRezervacijebyVikendica(req, res)
)

rezervacijaRouter.route('/dohvatiMojeOdbijeneRezervacije').post(
    (req, res)=>new RezervacijaController().dohvatiMojeOdbijeneRezervacije(req, res)
)

rezervacijaRouter.route('/dohvatiMojeRezervacije').post(
    (req, res)=>new RezervacijaController().dohvatiMojeRezervacije(req, res)
)



export default rezervacijaRouter;