"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const vlasnik_controller_1 = require("../controllers/vlasnik.controller");
const upload_1 = __importDefault(require("../config/upload"));
const vlasnikRouter = express_1.default.Router();
vlasnikRouter.post('/createVik', upload_1.default.array('images', 10), (req, res) => new vlasnik_controller_1.VlasnikController().createVik(req, res));
vlasnikRouter.route('/getVikByVlasnik').post((req, res) => new vlasnik_controller_1.VlasnikController().getVikByVlasnik(req, res));
vlasnikRouter.route('/getVikById').post((req, res) => new vlasnik_controller_1.VlasnikController().getVikById(req, res));
vlasnikRouter.route('/getAllVik').get((req, res) => new vlasnik_controller_1.VlasnikController().getAllVik(req, res));
vlasnikRouter.route('/deleteVik').post((req, res) => new vlasnik_controller_1.VlasnikController().deleteVik(req, res));
vlasnikRouter.post('/updateVik', upload_1.default.array('noveSlike'), (req, res) => new vlasnik_controller_1.VlasnikController().updateVik(req, res));
exports.default = vlasnikRouter;
