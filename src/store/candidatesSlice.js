import { candidatesApi } from '../services/api'
import { CANDIDATE_STAGES, DEFAULT_PAGE_SIZE } from '../utils/constants'
import { groupBy } from '../utils/helpers'

export const createCandidatesSlice = (set, get) => ({
  candidates: {
    items: [],
    loading: false,
    error: null,
    filters: {
      search: '',
      stage: ''
    },
    pagination: {
      page: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      total: 0,
      totalPages: 0
    },
    selectedCandidate: null,
    timeline: [],
    notes: [],
    kanbanData: {}
  },

  // Actions
  fetchCandidates: async () => {
    set(state => ({
      candidates: { ...state.candidates, loading: true, error: null }
    }))

    try {
      const { filters, pagination } = get().candidates
      const response = await candidatesApi.getAll({
        search: filters.search,
        stage: filters.stage,
        page: pagination.page,
        pageSize: pagination.pageSize
      })

      set(state => ({
        candidates: {
          ...state.candidates,
          items: response.data,
          pagination: response.pagination,
          loading: false
        }
      }))
    } catch (error) {
      set(state => ({
        candidates: {
          ...state.candidates,
          error: error.message,
          loading: false
        }
      }))
    }
  },

  fetchAllCandidatesForKanban: async () => {
    set(state => ({
      candidates: { ...state.candidates, loading: true, error: null }
    }))

    try {
      // Fetch all candidates without pagination for kanban view
      const response = await candidatesApi.getAll({ pageSize: 10000 })
      const candidates = response.data
      
      // Group candidates by stage
      const kanbanData = groupBy(candidates, 'stage')
      
      // Ensure all stages exist
      Object.values(CANDIDATE_STAGES).forEach(stage => {
        if (!kanbanData[stage]) {
          kanbanData[stage] = []
        }
      })

      set(state => ({
        candidates: {
          ...state.candidates,
          items: candidates,
          kanbanData,
          loading: false
        }
      }))
    } catch (error) {
      set(state => ({
        candidates: {
          ...state.candidates,
          error: error.message,
          loading: false
        }
      }))
    }
  },

  setCandidateFilters: (filters) => {
    set(state => ({
      candidates: {
        ...state.candidates,
        filters: { ...state.candidates.filters, ...filters },
        pagination: { ...state.candidates.pagination, page: 1 }
      }
    }))
    // Don't call fetchCandidates here - let useQuery handle the refetch
  },

  setCandidatesPage: (page) => {
    set(state => ({
      candidates: {
        ...state.candidates,
        pagination: { ...state.candidates.pagination, page }
      }
    }))
    // Don't call fetchCandidates here - let useQuery handle the refetch
  },

  setCandidatesPageSize: (pageSize) => {
    set(state => ({
      candidates: {
        ...state.candidates,
        pagination: { ...state.candidates.pagination, pageSize, page: 1 }
      }
    }))
    // Don't call fetchCandidates here - let useQuery handle the refetch
  },

  createCandidate: async (candidateData) => {
    try {
      const newCandidate = await candidatesApi.create(candidateData)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          items: [newCandidate, ...state.candidates.items],
          pagination: {
            ...state.candidates.pagination,
            total: state.candidates.pagination.total + 1
          }
        }
      }))

      return newCandidate
    } catch (error) {
      set(state => ({
        candidates: { ...state.candidates, error: error.message }
      }))
      throw error
    }
  },

  updateCandidate: async (id, updates) => {
    try {
      const updatedCandidate = await candidatesApi.update(id, updates)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          items: state.candidates.items.map(candidate =>
            candidate.id === id ? updatedCandidate : candidate
          ),
          // Update kanban data if stage changed
          kanbanData: updates.stage ? (() => {
            const newKanbanData = { ...state.candidates.kanbanData }
            
            // Remove from old stage
            Object.keys(newKanbanData).forEach(stage => {
              newKanbanData[stage] = newKanbanData[stage].filter(c => c.id !== id)
            })
            
            // Add to new stage
            if (!newKanbanData[updates.stage]) {
              newKanbanData[updates.stage] = []
            }
            newKanbanData[updates.stage].push(updatedCandidate)
            
            return newKanbanData
          })() : state.candidates.kanbanData
        }
      }))

      return updatedCandidate
    } catch (error) {
      set(state => ({
        candidates: { ...state.candidates, error: error.message }
      }))
      throw error
    }
  },

  moveCandidateStage: async (candidateId, newStage) => {
    return get().updateCandidate(candidateId, { stage: newStage })
  },

  fetchCandidateById: async (id) => {
    set(state => ({
      candidates: { ...state.candidates, loading: true, error: null }
    }))

    try {
      const candidate = await candidatesApi.getById(id)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          selectedCandidate: candidate,
          loading: false
        }
      }))

      return candidate
    } catch (error) {
      set(state => ({
        candidates: {
          ...state.candidates,
          error: error.message,
          loading: false
        }
      }))
      throw error
    }
  },

  fetchCandidateTimeline: async (id) => {
    try {
      const timeline = await candidatesApi.getTimeline(id)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          timeline
        }
      }))

      return timeline
    } catch (error) {
      set(state => ({
        candidates: { ...state.candidates, error: error.message }
      }))
      throw error
    }
  },

  fetchCandidateNotes: async (id) => {
    try {
      const notes = await candidatesApi.getNotes(id)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          notes
        }
      }))

      return notes
    } catch (error) {
      set(state => ({
        candidates: { ...state.candidates, error: error.message }
      }))
      throw error
    }
  },

  addCandidateNote: async (candidateId, noteData) => {
    try {
      const newNote = await candidatesApi.addNote(candidateId, noteData)
      
      set(state => ({
        candidates: {
          ...state.candidates,
          notes: [newNote, ...state.candidates.notes]
        }
      }))

      return newNote
    } catch (error) {
      set(state => ({
        candidates: { ...state.candidates, error: error.message }
      }))
      throw error
    }
  },

  getCandidateById: (id) => {
    return get().candidates.items.find(candidate => candidate.id === id)
  },

  clearCandidatesError: () => {
    set(state => ({
      candidates: { ...state.candidates, error: null }
    }))
  },

  clearSelectedCandidate: () => {
    set(state => ({
      candidates: {
        ...state.candidates,
        selectedCandidate: null,
        timeline: [],
        notes: []
      }
    }))
  }
})