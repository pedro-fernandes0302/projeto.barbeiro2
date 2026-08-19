import { Router, Request, Response } from 'express';
import pool from '../db/index';

const router = Router();

// Dados básicos do barbeiro pela URL pública
router.get('/barbeiros/:slug', async (req: Request, res: Response) => {
  const { slug } = req.params;

  const resultado = await pool.query(
    'SELECT id, nome, nome_barbearia, hora_abertura, hora_fechamento FROM barbeiros WHERE slug = $1',
    [slug]
  );

  if (resultado.rows.length === 0) {
    return res.status(404).json({ mensagem: 'Barbearia não encontrada' });
  }

  res.json(resultado.rows[0]);
});

// Cliente cria agendamento sem precisar de login
router.post('/barbeiros/:slug/agendamentos', async (req: Request, res: Response) => {
  const { slug } = req.params;
  const { cliente_nome, cliente_telefone, data_hora, duracao_minutos } = req.body;

  const barbeiro = await pool.query('SELECT id FROM barbeiros WHERE slug = $1', [slug]);

  if (barbeiro.rows.length === 0) {
    return res.status(404).json({ mensagem: 'Barbearia não encontrada' });
  }

  const barbeiroId = barbeiro.rows[0].id;

  const conflito = await pool.query(
    'SELECT * FROM agendamentos WHERE data_hora = $1 AND barbeiro_id = $2',
    [data_hora, barbeiroId]
  );

  if (conflito.rows.length > 0) {
    return res.status(409).json({ mensagem: 'Horário indisponível' });
  }

  await pool.query(
    'INSERT INTO agendamentos (cliente_nome, cliente_telefone, data_hora, duracao_minutos, barbeiro_id) VALUES ($1, $2, $3, $4, $5)',
    [cliente_nome, cliente_telefone, data_hora, duracao_minutos, barbeiroId]
  );

  res.status(201).json({ mensagem: 'Agendamento criado com sucesso' });
});

export default router;