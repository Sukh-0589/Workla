import React, { useState, useEffect } from 'react';

const ApplicantDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch('/api/applications');
        if (!response.ok) {
          throw new Error('Failed to fetch applications');
        }
        const data = await response.json();
        const userApplications = data.filter(app => app.userId === user?.email);
        setApplications(userApplications);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user?.email]);

  const appliedJobsCount = applications.filter(app => app.status === 'applied').length;
  const shortlistedJobsCount = applications.filter(app => app.status === 'shortlisted').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4">Applicant Dashboard</h1>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Welcome, {user?.email}!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">This is your dashboard. You can view your applications and manage your profile here.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{appliedJobsCount}</h3>
              <p className="text-gray-600 dark:text-gray-400">Jobs Applied</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{shortlistedJobsCount}</h3>
              <p className="text-gray-600 dark:text-gray-400">Jobs Shortlisted</p>
            </div>
          </div>

          {loading && <p className="text-gray-600 dark:text-gray-400">Loading your applications...</p>}
          {error && <p className="text-red-500">Error: {error}</p>}

        </div>
      </div>
    </div>
  );
};

export default ApplicantDashboard;