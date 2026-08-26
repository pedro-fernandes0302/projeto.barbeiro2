import express, { Request, Response } from 'express';
import pool from './db/index';
import authRoutes from './routes/auth';
import agendamentosRoutes from './routes/agendamento';
import publicRoutes from './routes/public';
import cors from 'cors';

const app = express();
const PORT = 3333;

app.use(express.json());
app.use(cors());
app.use(authRoutes);
app.use(agendamentosRoutes);
app.use(publicRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('API rodando');
});

app.get('/teste-db', async (req: Request, res: Response) => {
  const resultado = await pool.query('SELECT NOW()');
  res.json(resultado.rows[0]);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});