import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/user.router'
import vikendiceRouter from './routers/vikendica.router'
import path from 'path';
import rezervacijaRouter from './routers/rezervacija.router'

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/planinska_vikendica')
const conn = mongoose.connection
conn.once('open', ()=>{
    console.log("DB ok")
})

const router = express.Router()
router.use("/users", userRouter)
router.use("/vikendica",vikendiceRouter)
router.use('/rezervacija',rezervacijaRouter)
router.use("/uploads", express.static(path.join(__dirname, '../uploads')))
app.use('/', router)

app.listen(4000, ()=>console.log('Express running on port 4000'))
