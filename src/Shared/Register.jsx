import Lottie from 'lottie-react';
import React from 'react';
import registerjson from '../assets/registerjson.json'
import { Link } from 'react-router';
const Register = () => {

  const handleRegister = e => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;
    console.log(name, email, password, photo)
  }

  return (
    <div className="hero bg-base-200 min-h-screen">

      <div className="hero-content flex-col lg:flex-row-reverse">

        <div className="text-center gap-14 lg:text-left">
          <h1 className="text-5xl font-bold">Please Register!</h1>
          <p className="py-6">
            <Lottie animationData={registerjson} loop={true}></Lottie>
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <label className="label">Name</label>
              <input type="text" name='name' className="input" placeholder="Enter your name" />

              <label className="label">Email</label>
              <input type="email" name='email' className="input" placeholder="Email" />

              <label className="input validator">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                    ></path>
                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                  </g>
                </svg>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  name='password'
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
                  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                />
              </label>
              <p className="validator-hint hidden">
                Must be more than 6 characters, including
                <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
              </p>

              <label className="label">Photo</label>
              <input type="text" name='photo' className="input" placeholder="Enter photo url" />

              <div><a className="link link-hover">Forgot password?</a></div>
              <button className="btn btn-neutral mt-4">Register</button>
              <Link to="/login"><p>Already have an account? please <span className='text-bold underline '></span>  <span className='cursor-pointer underline text-bold'>Login</span></p></Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;