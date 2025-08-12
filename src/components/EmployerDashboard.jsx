import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const EmployerDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('/api/jobs');
        if (!response.ok) {
          throw new Error('Failed to fetch jobs');
        }
        const data = await response.json();
        // In a real app, you'd filter jobs by the logged-in employer's ID.
        // Here, we'll filter by the organization name matching the user's email for demonstration.
        const userJobs = data.filter(job => job.organization === user?.email);
        setJobs(userJobs);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchJobs();
  }, [user?.email]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">Employer Dashboard</h1>
          <Link 
            to="/employer/jobs/new" 
            className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
          >
            Post a New Job
          </Link>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Welcome, {user?.email}!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">This is your dashboard where you can manage your job postings.</p>
          
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Your Job Postings</h3>
          {loading && <p className="text-gray-600 dark:text-gray-400">Loading your job postings...</p>}
          {error && <p className="text-red-500">Error: {error}</p>}
          {!loading && !error && jobs.length > 0 && (
            <ul className="space-y-4">
              {jobs.map(job => (
                <li key={job.id} className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white">{job.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{job.organization}</p>
                  </div>
                  <Link 
                    to={`/employer/jobs/${job.id}/applicants`} 
                    className="bg-secondary hover:bg-secondary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                  >
                    View Applicants
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {!loading && !error && jobs.length === 0 && (
            <p className="text-gray-600 dark:text-gray-400">You have not posted any jobs yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
