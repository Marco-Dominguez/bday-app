import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import sessionRoutes from './routes/session.js'
import pijamadaRoutes from './routes/pijamada.js'
import giftsRoutes from './routes/gifts.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/session', sessionRoutes)
app.use('/api/pijamada', pijamadaRoutes)
app.use('/api/gifts', giftsRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})
