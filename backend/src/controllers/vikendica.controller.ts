import express from 'express'
import VikendicaM from '../models/vikendica'
import { ParamsDictionary, Request, Response } from 'express-serve-static-core';
import { ParsedQs } from 'qs';
import fs from 'fs';

export class VikendicaController{
    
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

    getVikById = (req:express.Request,res:express.Response) =>{

        let id=req.body._id;
        //console.log(id)

        if(id){
            VikendicaM.findOne({_id:id}).then(vikendica=>{
                //console.log(vikendica)
                res.json(vikendica)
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

        let id=req.body._id;
        VikendicaM.deleteOne({_id:id}).then(ok=>{
            //console.log("Uspešno obrisan");
            res.json({message:"Uspešno obrisan"});
        }).catch(err=>{
            res.json({message:"Bezuspešno obrisan"})
        })
    }

    updateVik = (req:express.Request, res:express.Response) => {
        //console.log('BODY:', req.body);
        //console.log('FILES:', req.files);

        let obrisaneSlike=req.body.obrisaneSlike
        let _id=req.body._id;
        let obrisane: string[] = [];

        try {
        obrisane = JSON.parse(obrisaneSlike || '[]');
        } catch (e) {
        console.log('obrisaneSlike nije validan JSON');
        }

        
        const files = req.files as Express.Multer.File[];
        const noveSlike = files.map((f: Express.Multer.File) => f.filename);

        VikendicaM.findOne({ _id:_id })
        .then(vik => {
            if (!vik) {
            res.json({ message: 'Vikendica nije pronađena.' });
            return;
            }

            vik.naziv=req.body.naziv;
            vik.mesto = req.body.mesto;
            vik.opis =  req.body.opis;
            if(vik.cenovnik){
                vik.cenovnik.letnjiPeriod = Number( req.body.cenaLetnja);
                vik.cenovnik.zimskiPeriod = Number( req.body.cenaZimska);
            }
            vik.telefon = req.body.telefon;
            vik.koordinate = { lat: Number(req.body.lat), lng: Number(req.body.lng) };

            if (obrisane.length > 0) {
            vik.galerijaSlika = vik.galerijaSlika.filter(
                s => !obrisane.includes(s)
            );

            obrisane.forEach(s => {
                fs.unlink(`./uploads/${s}`, err => {
                if (err) console.log('Greška pri brisanju slike:', s);
                });
            });
            }

            if (noveSlike.length > 0) {
                vik.galerijaSlika.push(...noveSlike);
            }

            vik.save()
            .then(() => {
                //console.log('Vikendica uspešno ažurirana')
                res.json({ message: 'Vikendica uspešno ažurirana' });
            })
            .catch(err => {
                console.log(err);
                res.json({ message: 'Greška pri čuvanju vikendice' });
            });
        })
        .catch(err => {
            console.log(err);
            res.json({ message: 'Greška pri pronalaženju vikendice' });
        });
    };

    addOcena= (req:express.Request,res: express.Response) =>{
        let ocenica={korisnik:req.body.korisnik, ocena:req.body.ocena, komentar:req.body.komentar, datum:new Date() }
        VikendicaM.updateOne({_id:req.body._id},{ $push: { ocene: ocenica } }).then(ok=>{
            //console.log("USEPSAN UPDATE")
            res.json(1)
        }).catch(err=>{
            res.json(-1)
        })
    }

    dohvatiSveNeblokirane = (req:express.Request,res:express.Response) =>{
        const today = new Date();

        VikendicaM.find({
        $or: [
            { blokiranaDo: { $exists: false } },                      
            { blokiranaDo: { $lte: today } }         
        ]
        })
        .then(vikendice => {
            res.json(vikendice);
        })
        .catch(err => {
            res.json([]);
        });
    }

    blokirajNa48h= (req:express.Request,res: express.Response) =>{

        VikendicaM.updateOne({_id:req.body._id},{blokiranaDo: req.body.blokiranaDo }).then(ok=>{
            //console.log("USEPSAN BLOK")
            res.json(1)
        }).catch(err=>{
            res.json(-1)
        })
    }

}