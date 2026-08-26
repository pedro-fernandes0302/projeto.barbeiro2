// import { useState } from 'react'
import './login.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScissors, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useState} from 'react';


function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  
  function handleLoginSucesso(){ 
      navigate('/painel')
    };
    
    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        const response = await fetch('http://localhost:3333/login',{   
            method : 'POST',
            headers:{ 'Content-Type': 'application/json'},
            body:JSON.stringify({email,senha})});
            const dados = await response.json()
            if (dados.token){
                localStorage.setItem('token',dados.token);
                handleLoginSucesso();
            }
           
            
    };



    return(
        <div className='auth-page'>
            <div className='auth-card'>

                <div className='auth-emblem'>
                    <FontAwesomeIcon icon={faScissors} />
                </div>

                <h1>Barbearia</h1>
                <p className='auth-subtitle'>Entre para gerenciar seus agendamentos</p>

                <form className='auth-form' onSubmit={handleSubmit}>
                    <label className='auth-field'>
                        <span>E-mail</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faEnvelope} />
                            <input type="email" name="email" onChange={(e) => setEmail(e.target.value)} placeholder="seuemail@exemplo.com" />
                        </div>
                    </label>

                    <label className='auth-field'>
                        <span>Senha</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faLock} />
                            <input type="password" name="senha" onChange={(e) => setSenha(e.target.value)} placeholder="••••••••" />
                        </div>
                    </label>

                    <button type="submit" className='auth-btn'>Entrar</button>
                </form>

                <p className='auth-footer'>
                    Ainda não tem conta? <Link to="/register">Criar conta</Link>
                </p>

            </div>
        </div>
    );
};

export default Login;