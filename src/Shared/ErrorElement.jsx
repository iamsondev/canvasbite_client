import React from 'react';
import { useRouteError } from 'react-router';

const ErrorElement = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-white dark:from-gray-900 dark:to-gray-800 px-4 py-10">
      <img
        src="https://i.ibb.co/V0R0P6bF/20945761.jpg"
        alt="Error Illustration"
        className="max-w-xs sm:max-w-sm mb-8 rounded-lg shadow-lg"
      />

      <div className="text-center max-w-md">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          {error?.status || 404} — Oops!
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          {error?.statusText || error?.message || 'Something went wrong. Please try again later.'}
        </p>

        <a
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition duration-200"
        >
          ⬅ Go Back Home
        </a>
      </div>
    </div>
  );
};

export default ErrorElement;
