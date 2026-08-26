// import { useState } from 'react'
import './register.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScissors, faUser, faEnvelope, faPhone, faLock } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
function Register() {
    return(
        <div className='auth-page'>
            <div className='auth-card'>

                <div className='auth-emblem'>
                    <FontAwesomeIcon icon={faScissors} />
                </div>

                <h1>Criar conta</h1>
                <p className='auth-subtitle'>Cadastre-se para agendar seu horário</p>

                <form className='auth-form'>
                    <label className='auth-field'>
                        <span>Nome completo</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faUser} />
                            <input type="text" name="nome" placeholder="Seu nome" />
                        </div>
                    </label>

                    <label className='auth-field'>
                        <span>E-mail</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faEnvelope} />
                            <input type="email" name="email" placeholder="seuemail@exemplo.com" />
                        </div>
                    </label>

                    <label className='auth-field'>
                        <span>Telefone</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faPhone} />
                            <input type="tel" name="telefone" placeholder="(62) 99999-9999" />
                        </div>
                    </label>

                    <label className='auth-field'>
                        <span>Senha</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faLock} />
                            <input type="password" name="senha" placeholder="Mínimo 6 caracteres" />
                        </div>
                    </label>

                    <label className='auth-field'>
                        <span>Confirmar senha</span>
                        <div className='auth-input-wrap'>
                            <FontAwesomeIcon icon={faLock} />
                            <input type="password" name="confirmarSenha" placeholder="Repita a senha" />
                        </div>
                    </label>

                    <button type="button" className='auth-btn'>Criar conta</button>
                </form>
                <p>Já possui conta?       <Link className='logarlink' to="/login">Logar</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;