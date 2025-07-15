import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router';
import Lottie from 'lottie-react';
import Swal from 'sweetalert2';

import loginjson from '../assets/loginjson.json';
import { AuthContext } from '../Pages/Context/AuthContext';
import SocialLogin from './SocialLogin';

const Login = () => {
  const { signInUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then((result) => {
        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: 'Welcome back!',
          timer: 2000,
          showConfirmButton: false,
        });
        navigate('/');
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed!',
          text: error.message,
        });
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <div className="py-6">
            <Lottie loop={true} animationData={loginjson}></Lottie>
          </div>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleLogin}>
              <label className="label">Email</label>
              <input type="email" name="email" className="input" placeholder="Email" required />

              <label className="label">Password</label>
              <input type="password" name="password" className="input" placeholder="Password" required />

              <div><a className="link link-hover">Forgot password?</a></div>

              <button className="btn btn-neutral mt-4">Login</button>

              <p className="mt-2">
                Don’t have an account?
                <Link to="/register">
                  <span className="text-blue-500 ml-1 hover:underline">Register</span>
                </Link>
              </p>
            </form>

            <SocialLogin />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
