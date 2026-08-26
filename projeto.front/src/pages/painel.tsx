// import { useState } from 'react'
import './painel.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScissors, faCalendarCheck, faUsers, faClock, faBell } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from 'react';
interface Agendamento {
  id: number;
  barbeiro_id: number;
  cliente_nome: string;
  cliente_telefone: string;
  data_hora: string;
  duracao_minutos: number;
  recorrente_id: number | null;
  status: string;
}
function Painel() {
    
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
        useEffect(() => {
        const token = localStorage.getItem('token')
        fetch('http://localhost:3333/agendamentos', {
            headers: { 'Authorization': `Bearer ${token}` },
            cache: 'no-store'
        })
        .then(response => response.json())
        .then(data => {
            setAgendamentos(data)
        })
        }, [])
    
   return(
    <>
    <div className='navbar'>
        <div className='navbar-brand'>
            <FontAwesomeIcon icon={faScissors} />
            <span>Barbearia</span>
        </div>
        <ul>
            <li>AGENDA</li>
            <li>CLIENTES</li>
            <li>SERVIÇOS</li>
        </ul>
        <div className='navbar-user'>
            <FontAwesomeIcon icon={faBell} />
            <span>Pedro</span>
        </div>
    </div>

    <div className='painel-resumo'>
        <div className='resumo-card'>
            <FontAwesomeIcon icon={faCalendarCheck} />
            <div>
                <strong>{agendamentos.length}</strong>
                <span>Agendamentos hoje</span>
            </div>
        </div>
        <div className='resumo-card'>
            <FontAwesomeIcon icon={faClock} />
            <div>
                <strong>3</strong>
                <span>Próximos horários</span>
            </div>
        </div>
        <div className='resumo-card'>
            <FontAwesomeIcon icon={faUsers} />
            <div>
                <strong>48</strong>
                <span>Clientes ativos</span>
            </div>
        </div>
    </div>

    <div className='painel-agenda'>
        <h1>Agenda de hoje</h1>

        <table className='agenda-tabela'>
            <thead>
                <tr>
                    <th>Horário</th>
                    <th>Cliente</th>
                    <th>Duração</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {agendamentos.map((agendamento) => (
                    <tr key={agendamento.id}>
                        <td>{new Date(agendamento.data_hora).toLocaleString('pt-BR')}</td>
                        <td>{agendamento.cliente_nome}</td>
                        <td>{agendamento.duracao_minutos} min</td>
                        <td><span className={`status status-${agendamento.status}`}>{agendamento.status}</span></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>
);
};

export default Painel;