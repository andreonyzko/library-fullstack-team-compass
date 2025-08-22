import React, { type ReactNode } from 'react'
import "./AuthLayout.css"

type AuthLayoutprops={
  children : ReactNode;
}

const AuthLayout = ({ children }:  AuthLayoutprops)  => {
  return (
    <section className='container'>
      <div className='container_input'>
        <h1>Entre em sua conta</h1>
        {children}
      </div>
    </section>
  );
}

export default AuthLayout