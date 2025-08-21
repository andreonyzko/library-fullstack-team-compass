import React, { useState, type ReactNode } from 'react'
import GeneralInput from '../GeneralInput';
import "./LoginForm.css"

type LoginFormProps ={
    children: ReactNode;
}

const LoginForm = ({children} : LoginFormProps) => {
const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");
  return (
    <section className='container'>
      <div className='container-elements'>
      <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <GeneralInput type='email' value={email} onChange={setEmail}/>
      </div>
      <div className="input-group">
            <label htmlFor="password">senha</label>
            <GeneralInput type='password' value={senha} onChange={setSenha}/>
       </div>
       <button className='button'>entrar</button>
       </div>
    </section>
  )
}

export default LoginForm