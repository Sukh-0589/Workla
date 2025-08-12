import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import JobPostings from './components/JobPostings.jsx';
import JobDetails from './components/JobDetails.jsx';
import HeroSection from './components/HeroSection.jsx';
import TargetAudience from './components/TargetAudience.jsx';
import Benefits from './components/Benefits.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Testimonials from './components/Testimonials.jsx';
import EmployerCTA from './components/EmployerCTA.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import EmployerDashboard from './components/EmployerDashboard.jsx';
import CreateJob from './components/CreateJob.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import ApplicantLogin from './components/ApplicantLogin.jsx';
import ApplicantDashboard from './components/ApplicantDashboard.jsx';
import ApplicantSignup from './components/ApplicantSignup.jsx';

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') {
    return
  }
 
  const { worker } = await import('./mocks/browser.js')
 
  // `worker.start()` returns a Promise that resolves
  // once the Service Worker is up and ready to intercept requests.
  return worker.start()
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: (
          <>
            <HeroSection />
            <TargetAudience />
            <Benefits />
            <HowItWorks />
            <Testimonials />
            <EmployerCTA />
            <FinalCTA />
          </>
        ),
      },
      {
        path: 'jobs',
        element: <JobPostings />,
      },
      {
        path: 'jobs/:id',
        element: <JobDetails />,
      },
      {
        path: 'login/employer',
        element: <Login />,
      },
      {
        path: 'login/applicant',
        element: <ApplicantLogin />,
      },
      {
        path: 'signup/employer',
        element: <Signup />,
      },
      {
        path: 'signup/applicant',
        element: <ApplicantSignup />,
      },
      {
        path: 'employer',
        element: <PrivateRoute />,
        children: [
          {
            path: 'dashboard',
            element: <EmployerDashboard />,
          },
          {
            path: 'jobs/new',
            element: <CreateJob />,
          },
        ],
      },
      {
        path: 'applicant/dashboard',
        element: <ApplicantDashboard />,
      },
    ],
  },
]);

enableMocking().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
});