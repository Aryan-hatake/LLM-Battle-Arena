import express from 'express'
import JudgeResult from './services/graph.ai.service.js'
import cors from 'cors'


const corsOptions = {
  origin: 'http://localhost:5173',
  methods: 'GET,POST,PUT,DELETE',
  credentials: true,
};

const app = express()
app.use(cors(corsOptions))
app.use(express.json())
app.get("/health",(req,res)=>{
    res.status(200).json({status:"ok"})
})

app.post("/result",async(req,res)=>{
    const {problem} = req.body
    const result = await JudgeResult(problem)
    res.status(200).json({result})
})

export default app;