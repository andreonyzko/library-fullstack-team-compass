import React from 'react'

interface GeneralInputProps {
    type: "text"| "email" | "password",
    value:any,
    onChange: (value:string)=> void;
}

const GeneralInput : React.FC<GeneralInputProps> = ({type,value,onChange}) => {
  return (
    <div className='container'>
        <input type={type} value={value} onChange={(e)=> onChange(e.target.value)}/>
    </div>
  )
}

export default GeneralInput