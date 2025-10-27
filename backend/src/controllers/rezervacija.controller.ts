import express from 'express'
import RezervacijaM from '../models/rezervacija'
import VikendicaM from '../models/vikendica'
import vikendica from '../models/vikendica';
import { stringify } from 'querystring';

export class RezervacijaController{
    
    rezervacija = (req: express.Request, res: express.Response)=>{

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

        RezervacijaM.findOne({
            vikendica: rezervacija.vikendica,
            status: "prihvacena",
            $or: [
            { start: { $lt: rezervacija.end }, end: { $gt: rezervacija.start } },
            ],
        }).then((postojeca) => {
            if (postojeca) {
                return res.json({message:"Vikendica je već rezervisana u izabranom periodu. Izaberite druge datume.",});
            }
            new RezervacijaM(rezervacija).save().then(() =>
                res.json({message: "Uspešno slanje zahteva za rezervaciju",})
                ).catch((err) => {
                    console.error(err);
                    res.json({
                        message: "Neuspešno slanje zahteva za rezervaciju",
                    });
                });
         }).catch((err) => {
            console.error(err);
            res.json({
                message: "Greška pri proveri rezervacija",
            });
        });
    }

    dohvatiMojeAktuelneRez=(req:express.Request,res:express.Response)=>{
        const danas=new Date()
        RezervacijaM.find({turista:req.body.turista, status:'prihvacena', end: { $gte: danas }}).then(rezervacije=>{
            res.json(rezervacije)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }

    dohvatiMojeOdbijeneRezervacije=(req:express.Request,res:express.Response)=>{
        RezervacijaM.find({turista:req.body.turista, status:'odbijena'}).then(rezervacije=>{
            res.json(rezervacije)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }

    dohvatiMojeRezervacije=(req:express.Request,res:express.Response)=>{
        RezervacijaM.find({vlasnik:req.body.vlasnikUsername}).then(rezervacije=>{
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

    getRezervationLast24h = (req: express.Request, res: express.Response) => {
        const danas = new Date();
        const pre24h = new Date(danas.getTime() - 24 * 60 * 60 * 1000); 

        RezervacijaM.find({
            datumKreiranja: { $gte: pre24h } 
        }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
            res.json([]);
        });
    };

    getRezervationLast7d = (req: express.Request, res: express.Response) => {
        const danas = new Date();
        const pre7d = new Date(danas.getTime() - 7 * 24 * 60 * 60 * 1000); 

        RezervacijaM.find({
            datumKreiranja: { $gte: pre7d } 
        }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
            res.json([]);
        });
    };

    getRezervationLast30d = (req: express.Request, res: express.Response) => {
        const danas = new Date();
        const pre30d = new Date(danas.getTime() - 30 * 24 * 60 * 60 * 1000); 

        RezervacijaM.find({
            datumKreiranja: { $gte: pre30d } 
        }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
            res.json([]);
        });
    };

    getFinishedRezervation = (req: express.Request, res: express.Response) => {
        //console.log(req.body.turista)
        const danas=new Date();
        RezervacijaM.find({
            turista:req.body.turista,
            end:{$lt: danas}
        }).then(rezervacije => {
            res.json(rezervacije);
        }).catch(err => {
            console.log(err);
            res.json([]);
        });
    };

    addOcena = (req:express.Request,res: express.Response) =>{
        let ocenica={korisnik:req.body.korisnik, ocena:req.body.ocena, komentar:req.body.komentar, datum:new Date() }
        RezervacijaM.updateOne({_id:req.body._id},{ocena:ocenica}).then(ok=>{
            //console.log("USEPSAN UPDATE")
            res.json(1)
        }).catch(err=>{
            res.json(-1)
        })
    }

    dohvatiPrihvaceneRezervacijebyVikendica=(req:express.Request,res:express.Response)=>{
        let vikendicaId=req.body._id
        
        RezervacijaM.find({vikendica:vikendicaId, status:'prihvacena'}).then(rezervacije=>{
            res.json(rezervacije)
        }).catch(err=>{
            console.log(err)
            res.json([])
        })
    }


}