
import { http, HttpResponse } from 'msw'
import { jobs, applications } from './jobs'

export const handlers = [
  http.post('/api/submit', (req, res, ctx) => {
    return HttpResponse.json({ message: 'Form submitted successfully!' });
  }),

  http.get('/api/jobs', (req, res, ctx) => {
    return HttpResponse.json(jobs);
  }),

  http.get('/api/jobs/:id', ({ params }) => {
    const job = jobs.find(job => job.id === parseInt(params.id));
    if (job) {
      return HttpResponse.json(job);
    } else {
      return new HttpResponse('Job not found', { status: 404 });
    }
  }),

  http.post('/api/jobs', async ({ request }) => {
    const newJob = await request.json();
    newJob.id = jobs.length + 1;
    jobs.push(newJob);
    return HttpResponse.json(newJob, { status: 201 });
  }),

  http.get('/api/applications', (req, res, ctx) => {
    return HttpResponse.json(applications);
  }),
]
