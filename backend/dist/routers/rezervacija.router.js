"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const rezervacija_controller_1 = require("../controllers/rezervacija.controller");
const rezervacijaRouter = express_1.default.Router();
rezervacijaRouter.route('').post((req, res) => new rezervacija_controller_1.RezervacijaController().rezervacija(req, res));
rezervacijaRouter.route('/dohvatiMojeAktuelneRez').post((req, res) => new rezervacija_controller_1.RezervacijaController().dohvatiMojeAktuelneRez(req, res));
rezervacijaRouter.route('/dohvatiNeobradjeneRezervacije').post((req, res) => new rezervacija_controller_1.RezervacijaController().dohvatiNeobradjeneRezervacije(req, res));
rezervacijaRouter.route('/prihvati').post((req, res) => new rezervacija_controller_1.RezervacijaController().prihvatiRezervaciju(req, res));
rezervacijaRouter.route('/odbij').post((req, res) => new rezervacija_controller_1.RezervacijaController().odbijRezervaciju(req, res));
rezervacijaRouter.route('/otkazi').post((req, res) => new rezervacija_controller_1.RezervacijaController().otkaziRezervaciju(req, res));
exports.default = rezervacijaRouter;
