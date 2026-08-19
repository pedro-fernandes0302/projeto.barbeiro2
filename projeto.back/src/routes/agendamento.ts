import express, { Router , Request , Response } from 'express';
import pool from '../db/index';
import autenticarToken from '../middlewares/auth';
import { RequestComBarbeiro } from '../middlewares/auth';
const router = Router();

router.use(autenticarToken)

router.get('/agendamentos', async (req: RequestComBarbeiro, res: Response) => {
    const id = req.barbeiroId
    const resultado = await pool.query('SELECT * FROM agendamentos WHERE barbeiro_id = $1', [id])
    res.json(resultado.rows);

});

router.post('/agendamentos', async (req: RequestComBarbeiro, res: Response) => {
    const barbeiroId = req.barbeiroId;
    const {cliente_nome , cliente_telefone , data_hora , duracao_minutos} = req.body
     const procurar = await pool.query(`SELECT * FROM AGENDAMENTOS WHERE data_hora = $1 AND barbeiro_id = $2`,[data_hora, barbeiroId]);
    if (procurar.rows.length===0){
        const agendar = await pool.query(`INSERT INTO agendamentos (cliente_nome , cliente_telefone , data_hora, duracao_minutos , barbeiro_id) VALUES ($1, $2, $3,$4,$5)`, [cliente_nome , cliente_telefone , data_hora , duracao_minutos,barbeiroId])
        res.status(201).json({mensagem:'Agendamento criado com sucesso'})
    }
    else{
        res.status(409).json({mensagem:'Agendamento não disponivel'})
    }

});

export default router