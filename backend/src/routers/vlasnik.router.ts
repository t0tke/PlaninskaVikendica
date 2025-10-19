import express from 'express'
import { VlasnikController } from '../controllers/vlasnik.controller';
import upload from '../config/upload';

const vlasnikRouter = express.Router()

vlasnikRouter.post(
  '/createVik',
  upload.array('images', 10),
  (req, res) => new VlasnikController().createVik(req, res)
);

vlasnikRouter.route('/getVikByVlasnik').post((req,res)=>new VlasnikController().getVikByVlasnik(req,res));

vlasnikRouter.route('/getAllVik').get((req,res)=>new VlasnikController().getAllVik(req,res));

vlasnikRouter.route('/deleteVik').post((req,res)=>new VlasnikController().deleteVik(req,res));

export default vlasnikRouter;