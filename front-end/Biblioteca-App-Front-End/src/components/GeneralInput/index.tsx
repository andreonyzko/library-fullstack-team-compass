import React from 'react'

interface GeneralInputProps {
    type: "text"| "email" | "password",
    value:any,
    onChange: (value:string)=> void;
}

const GeneralInput : React.FC<GeneralInputProps> = ({type,value,onChange}) => {
 let placeholder = "";

  switch (type) {
    case "email":
      placeholder = "Digite seu e-mail";
      break;
    case "password":
      placeholder = "Digite sua senha";
      break;
    case "text":
    default:
      placeholder = "Digite aqui";
      break;
  }

  return (
    <div className='container'>
        <input type={type} placeholder={placeholder} value={value} onChange={(e)=> onChange(e.target.value)}/>
    </div>
  )
}

export default GeneralInput