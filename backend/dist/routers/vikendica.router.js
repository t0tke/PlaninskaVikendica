"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const upload_1 = __importDefault(require("../config/upload"));
const vikendica_controller_1 = require("../controllers/vikendica.controller");
const vikendicaRouter = express_1.default.Router();
vikendicaRouter.post('/createVik', upload_1.default.array('images', 10), (req, res) => new vikendica_controller_1.VikendicaController().createVik(req, res));
vikendicaRouter.route('/getVikByVlasnik').post((req, res) => new vikendica_controller_1.VikendicaController().getVikByVlasnik(req, res));
vikendicaRouter.route('/getVikById').post((req, res) => new vikendica_controller_1.VikendicaController().getVikById(req, res));
vikendicaRouter.route('/getAllVik').get((req, res) => new vikendica_controller_1.VikendicaController().getAllVik(req, res));
vikendicaRouter.route('/deleteVik').post((req, res) => new vikendica_controller_1.VikendicaController().deleteVik(req, res));
vikendicaRouter.post('/updateVik', upload_1.default.array('noveSlike'), (req, res) => new vikendica_controller_1.VikendicaController().updateVik(req, res));
vikendicaRouter.route('/addOcena').post((req, res) => new vikendica_controller_1.VikendicaController().addOcena(req, res));
vikendicaRouter.route('/dohvatiSveNeblokirane').get((req, res) => new vikendica_controller_1.VikendicaController().dohvatiSveNeblokirane(req, res));
vikendicaRouter.route('/blokirajNa48h').post((req, res) => new vikendica_controller_1.VikendicaController().blokirajNa48h(req, res));
exports.default = vikendicaRouter;
