import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-arcovel-gold disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "border-transparent bg-arcovel-gold text-arcovel-dark hover:bg-arcovel-gold-light shadow-[0_0_15px_rgba(201,168,76,0.3)] hover:shadow-[0_0_25px_rgba(201,168,76,0.5)]",
    secondary: "border-arcovel-border bg-arcovel-card text-arcovel-text hover:border-arcovel-gold hover:text-arcovel-gold",
    outline: "border-arcovel-gold text-arcovel-gold bg-transparent hover:bg-arcovel-gold/10"
  };

  const widthStyle = fullWidth ? "w-full" : "";
  const roundedStyle = "rounded-md";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${roundedStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;