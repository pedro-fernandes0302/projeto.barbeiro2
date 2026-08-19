import express, { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import pool from '../db/index'
import jwt from 'jsonwebtoken';
 
const router = Router();

router.post('/register', async (req: Request, res: Response) => {
  const { nome, email, senha, nome_barbearia } = req.body;
  const senhaHash = await bcrypt.hash(senha, 10);

  const slug = nome_barbearia
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove acentos
    .replace(/[^a-z0-9]+/g, '-') // troca tudo que não é letra/número por hífen
    .replace(/(^-|-$)/g, ''); // remove hífen no começo/fim

  await pool.query(
    'INSERT INTO barbeiros (nome, email, senha_hash, nome_barbearia, slug) VALUES ($1, $2, $3, $4, $5)',
    [nome, email, senhaHash, nome_barbearia, slug]
  );

  res.status(201).json({ mensagem: 'Barbeiro cadastrado com sucesso' });
});

router.post('/login', async(req:Request, res:Response) => {
  const {senha,email} = req.body;

  const resultado = await pool.query(`SELECT * FROM barbeiros WHERE email = $1`, [email]);

  if (resultado.rows.length ===0){
    return res.status(401).json({erro:'Email ou senha invalido'})
  };
  const senhacorreta = await bcrypt.compare(senha, resultado.rows[0].senha_hash);
 
  if(!senhacorreta){
    return res.status(401).json({erro:'Email ou senha invalido'})
  };
  const token = jwt.sign({id: resultado.rows[0].id},
    process.env.JWT_SECRET as string,
    {expiresIn: '1d'}
  );
res.json({token})
});



export default router;
