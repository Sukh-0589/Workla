import React from 'react';
import { Link } from 'react-router-dom';

const LoginOptions = ({ onOptionClick }) => {
  return (
    <div className="absolute top-16 right-0 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 w-48">
      <ul className="space-y-2">
        <li>
          <Link 
            to="/login/applicant" 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            onClick={onOptionClick}
          >
            Applicant Login
          </Link>
        </li>
        <li>
          <Link 
            to="/login/employer" 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            onClick={onOptionClick}
          >
            Employer Login
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default LoginOptions;