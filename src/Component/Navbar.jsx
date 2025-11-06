import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { navitems, companyDropdown, servicesDropdown, solutionDropdown } from './Navitems';
import Button from './Button';
import '../ComponentCSS/Navbar.css';

const Navbar = () => {
  const collapseRef = useRef();
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => {
    if (collapseRef.current && collapseRef.current.classList.contains('show')) {
      collapseRef.current.classList.remove('show');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getDropdownData = (title) => {
    switch (title) {
      case 'Company':
        return companyDropdown;
      case 'Services':
        return servicesDropdown;
      case 'Solutions':
        return solutionDropdown;
      default:
        return [];
    }
  };

  const renderNavItem = (item) => {
    const dropdownItems = getDropdownData(item.title);
    const hasDropdown = dropdownItems.length > 0;

    if (hasDropdown) {
      return (
        <li key={item.id} className="nav-item dropdown">
          <Link
            className="nav-link dropdown-toggle"
            to={item.path}
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {item.title}
          </Link>
          <ul className="dropdown-menu">
            {dropdownItems.map((subItem) => (
              <li key={subItem.id}>
                <Link
                  className="dropdown-item"
                  to={subItem.path}
                  onClick={closeMenu}
                >
                  {subItem.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      );
    }

    return (
      <li key={item.id} className="nav-item">
        <Link className="nav-link" to={item.path} onClick={closeMenu}>
          {item.title}
        </Link>
      </li>
    );
  };

  return (
    <nav className={`navbar navbar-expand-lg custom-navbar fixed-top shadow-sm ${scrolled ? 'scrolled' : ''}`}>
      <div className="container px-4">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <img src="/Images/logo(2).png" width={"50%"} alt="" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent" ref={collapseRef}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {navitems.map(renderNavItem)}
            <li className="nav-item">
              <div className="nav-button-wrapper" onClick={closeMenu}>
                <Button />
              </div>
            </li>
          </ul>
        </div>

      </div>

    </nav>

  );
};

export default Navbar;
