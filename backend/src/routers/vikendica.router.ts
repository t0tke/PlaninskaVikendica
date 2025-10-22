import express from 'express'
import upload from '../config/upload';
import { VikendicaController } from '../controllers/vikendica.controller';

const vikendicaRouter = express.Router()

vikendicaRouter.post(
  '/createVik',
  upload.array('images', 10),
  (req, res) => new VikendicaController().createVik(req, res)
);

vikendicaRouter.route('/getVikByVlasnik').post((req,res)=>new VikendicaController().getVikByVlasnik(req,res));

vikendicaRouter.route('/getVikById').post((req,res)=>new VikendicaController().getVikById(req,res));

vikendicaRouter.route('/getAllVik').get((req,res)=>new VikendicaController().getAllVik(req,res));

vikendicaRouter.route('/deleteVik').post((req,res)=>new VikendicaController().deleteVik(req,res));

vikendicaRouter.post(
  '/updateVik',
  upload.array('noveSlike'), 
  (req, res) => new VikendicaController().updateVik(req, res)
);

vikendicaRouter.route('/addOcena').post((req,res)=>new VikendicaController().addOcena(req,res));

vikendicaRouter.route('/dohvatiSveNeblokirane').get((req,res)=>new VikendicaController().dohvatiSveNeblokirane(req,res));

vikendicaRouter.route('/blokirajNa48h').post((req,res)=>new VikendicaController().blokirajNa48h(req,res));

export default vikendicaRouter;