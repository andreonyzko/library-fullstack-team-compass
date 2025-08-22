import React, { useState, type ReactNode } from 'react'
import GeneralInput from '../GeneralInput';
import "./LoginForm.css"

type LoginFormProps ={
    children: ReactNode,
    email: string,
    setEmail: (value:string) => void,
    password: string,
    setPassword: (value:string)=>void;
}

const LoginForm = ({children, email,setEmail,password,setPassword} : LoginFormProps) => {
const [showPassword, setShowPassword] = useState(false);
  return (
    <section className='container'>
      <div className='container-elements'>
      <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <GeneralInput type='email' value={email} onChange={setEmail}/>
      </div>
      <div className="input-group">
           
                <label htmlFor="password">senha</label>
                <div className='container-password'>
                    <GeneralInput 
                    type={showPassword?"text":"password"} 
                    value={password} 
                    onChange={setPassword}
                    toggleShowPassword={() => setShowPassword(prev => !prev)}
                    showPassword={showPassword}
                    />
                </div>
       </div>
            <button className='button'>ENTRAR</button>
       </div>
    </section>
  )
}

export default LoginForm