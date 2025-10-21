import express from 'express'
import RezervacijaM from '../models/rezervacija'
import VikendicaM from '../models/vikendica'
import vikendica from '../models/vikendica';

export class RezervacijaController{
    
    rezervacija = (req: express.Request, res: express.Response)=>{
        console.log(req.body); 

        let rezervacija={
            start:new Date(req.body.start),
            end:new Date(req.body.end),
            odrasli:req.body.odrasli,
            deca:req.body.deca,
            opis:req.body.opis,
            turista:req.body.turista,
            vikendica:req.body.vikendica,
            ukupnaCena:req.body.ukupnaCena,
            vlasnik: req.body.vlasnik, 
            status: "naCekanju"
        }

        new RezervacijaM(rezervacija).save().then(ok=>{
            res.json({message: "Uspešno slanje zahteva za rezervaciju"})
        }).catch(err=>{
            res.json({message: "Neuspešno slanje zahteva za rezervaciju"})
        })
    }

    dohvatiMojeAktuelneRez=(req:express.Request,res:express.Response)=>{
        const danas=new Date()
        RezervacijaM.find({turista:req.body.turista, status:'prihvacena', end: { $gte: danas }}).then(rezervacije=>{
            console.log(rezervacije)
            res.json(rezervacije)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }

    
    dohvatiNeobradjeneRezervacije = (req: express.Request, res: express.Response) => {
        const danas=new Date()
        RezervacijaM.find({
            vlasnik: req.body.vlasnikUsername,
            status: 'naCekanju',
            start: { $gte: danas }
        })
        .sort({ datumKreiranja: -1 }) 
        .then(rezervacije => {
            console.log(rezervacije);
            res.json(rezervacije);
        })
        .catch(err => {
            console.log(err);
            res.json([]);
        });
    };

    prihvatiRezervaciju=(req:express.Request,res:express.Response)=>{
        RezervacijaM.updateOne({_id:req.body._id},{status:'prihvacena'}).then(ok=>{
            res.json({message:"Uspešno prihvaćena"})
        }).catch(err=>{
            res.json({message:'Nije uspelo prihvatanje rezervacije'})
        })
    }

    odbijRezervaciju = (req:express.Request,res: express.Response) =>{
        RezervacijaM.updateOne({_id:req.body._id},{status:'odbijena', odbijenica:req.body.odbijenica}).then(ok=>{
            res.json({message:"Uspešno odbijena"})
        }).catch(err=>{
            res.json({message:'Nije uspelo odbijanje rezervacije'})
        })
    }

    otkaziRezervaciju = (req:express.Request,res: express.Response) =>{
        RezervacijaM.updateOne({_id:req.body._id},{status:'otkazana'}).then(ok=>{
            res.json({message:"Uspešno otkazana"})
        }).catch(err=>{
            res.json({message:'Nije uspelo otkazivanje rezervacije'})
        })
    }


}