import express from 'express'
import VikendicaM from '../models/vikendica'
import { Request, Response } from 'express-serve-static-core';
import { ParsedQs } from 'qs';

export class VlasnikController{
    
    createVik=(req:express.Request,res:express.Response)=>{

        const slike = req.files ? (req.files as Express.Multer.File[]) : [];

        //console.log('Primljeno', slike.length, 'slika.');
        //console.log(slike)

        const slikeNazivi=slike.map(f=>f.filename);


        
        let vikendica={
            naziv:req.body.naziv,
            mesto:req.body.mesto,
            opis:req.body.opis,
            cenovnik:{letnjiPeriod:req.body.cenaLetnja,zimskiPeriod:req.body.cenaZimska,},
            telefon:req.body.telefon,
            koordinate:{lat:req.body.lat,lng:req.body.lng},
            vlasnik:req.body.vlasnik,
            galerijaSlika:slikeNazivi
        }

        new VikendicaM(vikendica).save().then(ok=>{
            res.json({message: "Uspešno kreirana vikendica"})
        }).catch(err=>{
            console.log("Bezuspesno kreiranje vikendice")
            res.json({message:"Greška prilikom kreiranja vikendice"})
        })
    }

    getVikByVlasnik = (req:express.Request,res:express.Response) =>{

        let username=req.body.username;

        if(username){
            VikendicaM.find({vlasnik:username}).then(vikendice=>{
                res.json(vikendice)
            }).catch(err=>{
                console.log(err)
                res.json([])
            })
        }
    }

    getAllVik = (req:express.Request,res:express.Response) =>{
        VikendicaM.find({}).then(vikendice=>{
                res.json(vikendice)
            }).catch(err=>{
                console.log(err)
                res.json([])
            })
    }

    deleteVik = (req:express.Request,res:express.Response) =>{
        console.log("TU SAM")

        let id=req.body._id;
        VikendicaM.deleteOne({_id:id}).then(ok=>{
            console.log("Uspešno obrisan");
            res.json({message:"Uspešno obrisan"});
        }).catch(err=>{
            res.json({message:"Bezuspešno obrisan"})
        })
    }

}