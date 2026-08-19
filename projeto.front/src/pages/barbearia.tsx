// import { useState } from 'react'
import './barbearia.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

function Barbearia() {
    return(
        <>
        <div className='navbar'>
        <img className='logo' src="/barbeiro.png" alt="logo" />
        <ul>
            <li>
                AGENDAR
            </li>
            </ul>
        </div>
        <div className='infos'>
            <div className='telefone'>
             
                <h3>
                    Telefones - 62999999 <FontAwesomeIcon  className='telefonin' icon={faPhone} />
                </h3>

            </div>
            <div className='endereço'>
                <h3>ENDEREÇO</h3>
                <p>Rua blablabla- cep 6769898</p>
            </div>
            <div className='horarios'><h3>horarios</h3>
                <p>seg a sex: 9 às 20H <br></br>sab e dom: 8 as 18H</p>
            </div>
        </div>
        <div className='textofofo'>
            <img src="/fotodabarbearia.png" alt="foto da barbearia" />
            <h1>Bem-vindo à
                Barbearia</h1>
                <p>Nossa barbearia esta aberta desde 1969 e queremos fazer milagres em sua cabeça fiote
                    nossos barbeiro é clalificado pra carai vai tomando
                </p>
                {/* coloque oq quiser aqui */}
        </div>
            <div className='services'>
                <h1>Serviços</h1>
                <details>
                        <summary>SERVIÇOS</summary>
                        <p>corte</p>
                        <p>barba</p>
                        <p>sobrancelha</p>
                </details>
            </div>
        </>
    );


};


export default Barbearia;