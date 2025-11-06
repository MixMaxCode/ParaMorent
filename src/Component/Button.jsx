  import React from 'react'
  import '../ComponentCSS/Button.css'
  import { Link } from 'react-router-dom'

  const Button = ({ onClick }) => {
    return (
      <Link to="/contact" className="btn btn-primary" onClick={onClick}>Quote
      </Link>
    );
  };

  export default Button;