import React from 'react'
import "./GradientBackgroundWrapper.css"
import LogoAir from '../LogoAir/LogoAir';

type GradientBackgroundWrapperProps = {
  children: React.ReactNode;
};

const GradientBackgroundWrapper = ({ children }: GradientBackgroundWrapperProps) => {
  return (
    <div className='style'>
        <div className='style_logo'>
              <LogoAir/>
        </div>
        {children}
    </div>
  )
}

export default GradientBackgroundWrapper