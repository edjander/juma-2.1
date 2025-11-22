import express from 'express';
import cors from 'cors';
import roteiroRoutes from './routes/roteiro.routes';
import { connectDB } from './config/db';

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/roteiros', roteiroRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

export default app;
