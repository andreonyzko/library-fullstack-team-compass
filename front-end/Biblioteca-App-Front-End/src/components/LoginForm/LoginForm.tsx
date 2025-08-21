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
        <h2>E-mail</h2>
        <GeneralInput type='email' value={email} onChange={setEmail}/>
        <h2>Senha</h2>
        <GeneralInput type='password' value={senha} onChange={setSenha}/>
    </section>
  )
}

export default LoginForm