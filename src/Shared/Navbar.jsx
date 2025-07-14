import React, { useContext } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../Pages/Context/AuthContext';

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log('signed out')
      })
      .catch(error => {
        console.log(error)
      })
  }

  const links = (
    <>
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/allFoodPage">All Foods Page</NavLink></li>
      <li><NavLink to="/gallery">Galley</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <NavLink to="/" className="btn btn-ghost text-xl">CanvasBite</NavLink>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>

      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src={user.photoURL} alt="Profile" />
              </div>
            </label>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li><NavLink to={`/my-added-food/${user?.email}`}>My Added Foods</NavLink></li>
              <li><NavLink to="/addFood">Add Food</NavLink></li>
              <li><NavLink to="/myOrders">My Orders</NavLink></li>
              <li><button onClick={handleSignOut}>Sign Out</button></li>
            </ul>
          </div>
        ) : (
          <>
            <NavLink to="/register" className="btn mr-2">Register</NavLink>
            <NavLink to="/login" className="btn">Login</NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
