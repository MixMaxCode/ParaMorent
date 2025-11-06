import React from 'react';
import { Link } from 'react-router-dom';
import '../ComponentCSS/Dropdown.css';

const Dropdown = ({ items, onLinkClick }) => {
  return (
    <ul className="dropdown-menu">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={item.path} className={item.className} onClick={onLinkClick}>
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Dropdown;
