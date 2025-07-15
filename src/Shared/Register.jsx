import React, { use } from 'react';
import Lottie from 'lottie-react';
import { Link, useNavigate } from 'react-router';
import registerjson from '../assets/registerjson.json';
import { AuthContext } from '../Pages/Context/AuthContext';
import SocialLogin from './SocialLogin';
import Swal from 'sweetalert2';

const Register = () => {
  const {createUser} = use(AuthContext);
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;
    console.log(name, email, password, photo);

    // create user
    createUser(email, password)
    .then(result => {
      console.log(result)
        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: 'Welcome back!',
          timer: 2000,
          showConfirmButton: false,
        });
        navigate('/')
    })
    .catch(error => {
      console.log(error)
    })
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">

        {/* Lottie Section */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Please Register!</h1>
          <p className="py-6">
            <Lottie animationData={registerjson} loop={true} />
          </p>
        </div>

        {/* Form Section */}
        <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>

              {/* Name */}
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                required
                className="input input-bordered"
                placeholder="Enter your name"
              />

              {/* Email */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                required
                className="input input-bordered"
                placeholder="Enter your email"
              />

              {/* Password */}
              <label className="label">Password</label>
              <div className="flex items-center border rounded px-2 mb-2">
                <svg
                  className="h-[1em] opacity-50 mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                  </g>
                </svg>
                <input
                  type="password"
                  name="password"
                  required
                  className="input w-full border-none outline-none"
                  placeholder="Password"
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Must be at least 8 characters, with a number, lowercase and uppercase letter"
                />
              </div>

              {/* Photo URL */}
              <label className="label">Photo URL</label>
              <input
                type="text"
                name="photo"
                required
                className="input input-bordered"
                placeholder="Enter photo URL"
              />

              {/* Forgot Password */}
              <div className="mt-2">
                <a className="link link-hover text-sm">Forgot password?</a>
              </div>

              {/* Submit Button */}
              <button className="btn btn-neutral mt-4 w-full">Register</button>

              {/* Redirect to Login */}
              <p className="mt-4 text-sm text-center">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-600 underline font-semibold">
                  Login
                </Link>
              </p>

            </form>
            <SocialLogin></SocialLogin>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
