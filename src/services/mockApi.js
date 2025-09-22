import { http, HttpResponse } from 'msw'
import { setupWorker } from 'msw/browser'
import { 
  getAllJobs, 
  getJobById, 
  createJob as dbCreateJob, 
  updateJob as dbUpdateJob,
  reorderJobs,
  getAllCandidates,
  getCandidateById,
  updateCandidate as dbUpdateCandidate,
  createCandidate as dbCreateCandidate,
  getCandidateTimeline,
  getAssessmentByJobId,
  saveAssessment as dbSaveAssessment,
  submitAssessmentResponse,
  getCandidateNotes,
  addCandidateNote
} from './database'
import { getRandomDelay, shouldSimulateError, filterArray, paginateArray, sortBy } from '../utils/helpers'
import { generateId } from '../lib/utils'

// Helper function to simulate network delay and errors
async function simulateNetworkConditions() {
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()))
  
  if (shouldSimulateError(0.05)) { // 5% error rate
    throw new Error('Network error')
  }
}

// Jobs endpoints
const jobsHandlers = [
  // GET /jobs
  http.get('/jobs', async ({ request }) => {
    try {
      await simulateNetworkConditions()
      
      const url = new URL(request.url)
      const search = url.searchParams.get('search') || ''
      const status = url.searchParams.get('status') || ''
      const page = parseInt(url.searchParams.get('page')) || 1
      const pageSize = parseInt(url.searchParams.get('pageSize')) || 20
      const sort = url.searchParams.get('sort') || 'order'
      
      let jobs = await getAllJobs()
      
      // Apply filters
      if (search) {
        jobs = jobs.filter(job => 
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
        )
      }
      
      if (status) {
        jobs = jobs.filter(job => job.status === status)
      }
      
      // Apply sorting
      if (sort === 'title') {
        jobs = sortBy(jobs, 'title')
      } else if (sort === 'createdAt') {
        jobs = sortBy(jobs, 'createdAt', 'desc')
      } else {
        jobs = sortBy(jobs, 'order')
      }
      
      // Apply pagination
      const result = paginateArray(jobs, page, pageSize)
      
      return HttpResponse.json({
        data: result.data,
        pagination: result.pagination
      })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // GET /jobs/:id
  http.get('/jobs/:id', async ({ params }) => {
    try {
      await simulateNetworkConditions()
      
      const job = await getJobById(params.id)
      if (!job) {
        return HttpResponse.json({ error: 'Job not found' }, { status: 404 })
      }
      
      return HttpResponse.json(job)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // POST /jobs
  http.post('/jobs', async ({ request }) => {
    try {
      await simulateNetworkConditions()
      
      const jobData = await request.json()
      const newJob = {
        id: generateId(),
        ...jobData,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      const id = await dbCreateJob(newJob)
      return HttpResponse.json({ ...newJob, id }, { status: 201 })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // PATCH /jobs/:id
  http.patch('/jobs/:id', async ({ params, request }) => {
    try {
      await simulateNetworkConditions()
      
      const updates = await request.json()
      await dbUpdateJob(params.id, { ...updates, updatedAt: new Date() })
      
      const updatedJob = await getJobById(params.id)
      return HttpResponse.json(updatedJob)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // PATCH /jobs/:id/reorder
  http.patch('/jobs/:id/reorder', async ({ params, request }) => {
    try {
      // Higher error rate for reorder to test rollback
      if (shouldSimulateError(0.1)) {
        return HttpResponse.json({ error: 'Reorder failed' }, { status: 500 })
      }
      
      await simulateNetworkConditions()
      
      const { fromOrder, toOrder } = await request.json()
      await reorderJobs(fromOrder, toOrder, params.id)
      
      return HttpResponse.json({ success: true })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  })
]

// Candidates endpoints
const candidatesHandlers = [
  // GET /candidates
  http.get('/candidates', async ({ request }) => {
    try {
      await simulateNetworkConditions()
      
      const url = new URL(request.url)
      const search = url.searchParams.get('search') || ''
      const stage = url.searchParams.get('stage') || ''
      const page = parseInt(url.searchParams.get('page')) || 1
      const pageSize = parseInt(url.searchParams.get('pageSize')) || 20
      
      let candidates = await getAllCandidates()
      
      // Apply filters
      if (search) {
        candidates = candidates.filter(candidate => 
          candidate.name.toLowerCase().includes(search.toLowerCase()) ||
          candidate.email.toLowerCase().includes(search.toLowerCase())
        )
      }
      
      if (stage) {
        candidates = candidates.filter(candidate => candidate.stage === stage)
      }
      
      // Apply pagination
      const result = paginateArray(candidates, page, pageSize)
      
      return HttpResponse.json({
        data: result.data,
        pagination: result.pagination
      })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // GET /candidates/:id
  http.get('/candidates/:id', async ({ params }) => {
    try {
      await simulateNetworkConditions()
      
      const candidate = await getCandidateById(params.id)
      if (!candidate) {
        return HttpResponse.json({ error: 'Candidate not found' }, { status: 404 })
      }
      
      return HttpResponse.json(candidate)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // POST /candidates
  http.post('/candidates', async ({ request }) => {
    try {
      await simulateNetworkConditions()
      
      const candidateData = await request.json()
      const newCandidate = {
        id: generateId(),
        ...candidateData,
        appliedAt: new Date()
      }
      
      const id = await dbCreateCandidate(newCandidate)
      return HttpResponse.json({ ...newCandidate, id }, { status: 201 })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // PATCH /candidates/:id
  http.patch('/candidates/:id', async ({ params, request }) => {
    try {
      await simulateNetworkConditions()
      
      const updates = await request.json()
      await dbUpdateCandidate(params.id, updates)
      
      const updatedCandidate = await getCandidateById(params.id)
      return HttpResponse.json(updatedCandidate)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // GET /candidates/:id/timeline
  http.get('/candidates/:id/timeline', async ({ params }) => {
    try {
      await simulateNetworkConditions()
      
      console.log('Fetching timeline for candidate:', params.id)
      const timeline = await getCandidateTimeline(params.id)
      console.log('Timeline result:', timeline)
      return HttpResponse.json(timeline || [])
    } catch (error) {
      console.error('Timeline error:', error)
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // GET /candidates/:id/notes
  http.get('/candidates/:id/notes', async ({ params }) => {
    try {
      await simulateNetworkConditions()
      
      console.log('Fetching notes for candidate:', params.id)
      const notes = await getCandidateNotes(params.id)
      console.log('Notes result:', notes)
      return HttpResponse.json(notes || [])
    } catch (error) {
      console.error('Notes error:', error)
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // POST /candidates/:id/notes
  http.post('/candidates/:id/notes', async ({ params, request }) => {
    try {
      await simulateNetworkConditions()
      
      const noteData = await request.json()
      const newNote = {
        id: generateId(),
        candidateId: params.id,
        ...noteData
      }
      
      const id = await addCandidateNote(newNote)
      return HttpResponse.json({ ...newNote, id }, { status: 201 })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  })
]

// Assessments endpoints
const assessmentsHandlers = [
  // GET /assessments/:jobId
  http.get('/assessments/:jobId', async ({ params }) => {
    try {
      await simulateNetworkConditions()
      
      const assessment = await getAssessmentByJobId(params.jobId)
      if (!assessment) {
        return HttpResponse.json({ 
          id: generateId(),
          jobId: params.jobId,
          title: '',
          description: '',
          sections: []
        })
      }
      
      return HttpResponse.json(assessment)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // PUT /assessments/:jobId
  http.put('/assessments/:jobId', async ({ params, request }) => {
    try {
      await simulateNetworkConditions()
      
      const assessmentData = await request.json()
      const assessment = {
        ...assessmentData,
        jobId: params.jobId
      }
      
      await dbSaveAssessment(assessment)
      return HttpResponse.json(assessment)
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  }),

  // POST /assessments/:jobId/submit
  http.post('/assessments/:jobId/submit', async ({ params, request }) => {
    try {
      await simulateNetworkConditions()
      
      const responseData = await request.json()
      const response = {
        id: generateId(),
        assessmentId: params.jobId,
        ...responseData,
        submittedAt: new Date()
      }
      
      await submitAssessmentResponse(response)
      return HttpResponse.json(response, { status: 201 })
    } catch (error) {
      return HttpResponse.json({ error: error.message }, { status: 500 })
    }
  })
]

// Combine all handlers
const handlers = [...jobsHandlers, ...candidatesHandlers, ...assessmentsHandlers]

// Create the worker
export const worker = setupWorker(...handlers)