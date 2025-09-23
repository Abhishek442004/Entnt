import { API_ENDPOINTS } from '../utils/constants'

class ApiError extends Error {
  constructor(message, status, response) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.response = response
  }
}

function withBase(path) {
  // Ensure leading slash so requests target same-origin and MSW can intercept
  if (!path.startsWith('/')) return `/${path}`
  return path
}

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }))
    throw new ApiError(error.error || 'Request failed', response.status, response)
  }
  
  return response.json()
}

async function safeFetch(input, init) {
  // If MSW not ready on first paint, retry once after a tick
  try {
    return await fetch(input, init)
  } catch (err) {
    await new Promise(r => setTimeout(r, 50))
    return fetch(input, init)
  }
}

// Jobs API
export const jobsApi = {
  async getAll(params = {}) {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        searchParams.append(key, value.toString())
      }
    })
    
    const response = await safeFetch(`${withBase(API_ENDPOINTS.JOBS)}?${searchParams}`)
    return handleResponse(response)
  },

  async getById(id) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.JOBS)}/${id}`)
    return handleResponse(response)
  },

  async create(jobData) {
    const response = await safeFetch(withBase(API_ENDPOINTS.JOBS), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    })
    return handleResponse(response)
  },

  async update(id, updates) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.JOBS)}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    })
    return handleResponse(response)
  },

  async reorder(id, fromOrder, toOrder) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.JOBS)}/${id}/reorder`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fromOrder, toOrder }),
    })
    return handleResponse(response)
  },

  async delete(id) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.JOBS)}/${id}`, {
      method: 'DELETE',
    })
    return handleResponse(response)
  }
}

// Candidates API
export const candidatesApi = {
  async getAll(params = {}) {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        searchParams.append(key, value.toString())
      }
    })
    
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}?${searchParams}`)
    return handleResponse(response)
  },

  async getById(id) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}/${id}`)
    return handleResponse(response)
  },

  async create(candidateData) {
    const response = await safeFetch(withBase(API_ENDPOINTS.CANDIDATES), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(candidateData),
    })
    return handleResponse(response)
  },

  async update(id, updates) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    })
    return handleResponse(response)
  },

  async getTimeline(id) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}/${id}/timeline`)
    return handleResponse(response)
  },

  async getNotes(id) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}/${id}/notes`)
    return handleResponse(response)
  },

  async addNote(id, noteData) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.CANDIDATES)}/${id}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteData),
    })
    return handleResponse(response)
  }
}

// Assessments API
export const assessmentsApi = {
  async getByJobId(jobId) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.ASSESSMENTS)}/${jobId}`)
    return handleResponse(response)
  },

  async save(jobId, assessmentData) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.ASSESSMENTS)}/${jobId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(assessmentData),
    })
    return handleResponse(response)
  },

  async submit(jobId, responseData) {
    const response = await safeFetch(`${withBase(API_ENDPOINTS.ASSESSMENTS)}/${jobId}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(responseData),
    })
    return handleResponse(response)
  }
}

// Export the ApiError for error handling
export { ApiError }