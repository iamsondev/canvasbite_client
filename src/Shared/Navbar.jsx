import React from 'react';

const Navbar = () => {
  // Define submenu items with unique keys
  const submenuItems = (
    <>
      <li key="submenu-1"><a>Submenu 1</a></li>
      <li key="submenu-2"><a>Submenu 2</a></li>
    </>
  );

  return (
    <nav className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li key="mobile-item-1"><a>Item 1</a></li>
            <li key="mobile-parent">
              <a>Parent</a>
              <ul className="p-2">
                {submenuItems}
              </ul>
            </li>
            <li key="mobile-item-3"><a>Item 3</a></li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li key="desktop-item-1"><a>Item 1</a></li>
          <li key="desktop-parent">
            <details>
              <summary>Parent</summary>
              <ul className="p-2">
                {submenuItems}
              </ul>
            </details>
          </li>
          <li key="desktop-item-3"><a>Item 3</a></li>
        </ul>
      </div>

      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </nav>
  );
};

export default Navbar;