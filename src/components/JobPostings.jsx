import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const JobPostings = () => {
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
        setJobs(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-12 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800 dark:text-white">Explore Job Openings</h1>
        {loading && <p className="text-center text-gray-600 dark:text-gray-400">Loading jobs...</p>}
        {error && <p className="text-center text-red-500">Error: {error}</p>}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job, index) => (
              <div 
                key={job.id} 
                className="job-card bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                      {job.organization.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{job.title}</h2>
                      <p className="text-md text-gray-600 dark:text-gray-400">{job.organization}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">Posted on {job.date}</p>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">Technical Skills</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.technical_requirements.map(req => (
                        <span key={req} className="bg-primary/10 text-primary dark:bg-primary/20 dark:text-white/80 text-xs font-semibold px-3 py-1 rounded-full">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">Soft Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {job.non_technical_requirements.map(req => (
                        <span key={req} className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <Link 
                      to={`/jobs/${job.id}`} 
                      className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 w-full"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobPostings;
