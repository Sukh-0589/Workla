import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateJob = () => {
  const [title, setTitle] = useState('');
  const [technicalRequirements, setTechnicalRequirements] = useState('');
  const [nonTechnicalRequirements, setNonTechnicalRequirements] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const newJob = {
      title,
      organization: user?.email, // Use user's email as organization
      date: new Date().toISOString().split('T')[0],
      technical_requirements: technicalRequirements.split(',').map(req => req.trim()),
      non_technical_requirements: nonTechnicalRequirements.split(',').map(req => req.trim()),
      description,
    };

    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newJob),
      });

      if (!response.ok) {
        throw new Error('Failed to create job');
      }

      navigate('/employer/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8 bg-white dark:bg-gray-800 p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            Create a New Job Posting
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Job Title</label>
              <input
                id="title"
                name="title"
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            {/* Organization will be auto-filled from user data, so we can remove this field */}
            <div>
              <label htmlFor="technical-requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Technical Requirements (comma-separated)</label>
              <input
                id="technical-requirements"
                name="technicalRequirements"
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={technicalRequirements}
                onChange={(e) => setTechnicalRequirements(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="non-technical-requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Non-Technical Requirements (comma-separated)</label>
              <input
                id="non-technical-requirements"
                name="nonTechnicalRequirements"
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={nonTechnicalRequirements}
                onChange={(e) => setNonTechnicalRequirements(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Create Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJob;
