// import { useStore } from '../store'
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
// import { candidatesApi } from '../services/api'
// import { toast } from 'sonner'
// import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants'

// export function useCandidates() {
//   const {
//     candidates,
//     fetchCandidates,
//     fetchAllCandidatesForKanban,
//     setCandidateFilters,
//     setCandidatesPage,
//     setCandidatesPageSize,
//     createCandidate,
//     updateCandidate,
//     moveCandidateStage,
//     clearCandidatesError
//   } = useStore()

//   const queryClient = useQueryClient()

//   // Query for candidates list
//   const {
//     data: candidatesData,
//     isLoading,
//     error,
//     refetch
//   } = useQuery({
//     queryKey: ['candidates', candidates.filters, candidates.pagination],
//     queryFn: fetchCandidates,
//     staleTime: 2 * 60 * 1000, // 2 minutes
//     keepPreviousData: true
//   })

//   // Query for kanban data
//   const {
//     data: kanbanData,
//     isLoading: kanbanLoading,
//     refetch: refetchKanban
//   } = useQuery({
//     queryKey: ['candidates-kanban'],
//     queryFn: fetchAllCandidatesForKanban,
//     staleTime: 2 * 60 * 1000
//   })

//   // Create candidate mutation
//   const createCandidateMutation = useMutation({
//     mutationFn: createCandidate,
//     onSuccess: () => {
//       toast.success('Candidate created successfully!')
//       queryClient.invalidateQueries(['candidates'])
//       queryClient.invalidateQueries(['candidates-kanban'])
//     },
//     onError: (error) => {
//       toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
//     }
//   })

//   // Update candidate mutation
//   const updateCandidateMutation = useMutation({
//     mutationFn: ({ id, updates }) => updateCandidate(id, updates),
//     onSuccess: () => {
//       toast.success(SUCCESS_MESSAGES.CANDIDATE_UPDATED)
//       queryClient.invalidateQueries(['candidates'])
//       queryClient.invalidateQueries(['candidates-kanban'])
//       queryClient.invalidateQueries(['candidate'])
//     },
//     onError: (error) => {
//       toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
//     }
//   })

//   // Move candidate stage mutation
//   const moveCandidateMutation = useMutation({
//     mutationFn: ({ candidateId, newStage }) => moveCandidateStage(candidateId, newStage),
//     onSuccess: () => {
//       toast.success('Candidate stage updated successfully!')
//       queryClient.invalidateQueries(['candidates'])
//       queryClient.invalidateQueries(['candidates-kanban'])
//     },
//     onError: (error) => {
//       toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
//     }
//   })

//   return {
//     // Data
//     candidates: candidates.items,
//     kanbanData: candidates.kanbanData,
//     filters: candidates.filters,
//     pagination: candidates.pagination,
//     loading: isLoading,
//     kanbanLoading,
//     error: error?.message || candidates.error,

//     // Actions
//     refetch,
//     refetchKanban,
//     setFilters: setCandidateFilters,
//     setPage: setCandidatesPage,
//     setPageSize: setCandidatesPageSize,
//     clearError: clearCandidatesError,

//     // Mutations
//     createCandidate: createCandidateMutation.mutateAsync,
//     updateCandidate: updateCandidateMutation.mutateAsync,
//     moveCandidate: moveCandidateMutation.mutateAsync,

//     // Mutation states
//     isCreating: createCandidateMutation.isPending,
//     isUpdating: updateCandidateMutation.isPending,
//     isMoving: moveCandidateMutation.isPending
//   }
// }

// export function useCandidate(id) {
//   const {
//     candidates,
//     fetchCandidateById,
//     fetchCandidateTimeline,
//     fetchCandidateNotes,
//     addCandidateNote,
//     clearSelectedCandidate
//   } = useStore()

//   const queryClient = useQueryClient()

//   // Query for candidate details
//   const {
//     data: candidate,
//     isLoading: candidateLoading,
//     error: candidateError
//   } = useQuery({
//     queryKey: ['candidate', id],
//     queryFn: () => fetchCandidateById(id),
//     enabled: !!id,
//     staleTime: 2 * 60 * 1000
//   })

//   // Query for candidate timeline
//   const {
//     data: timeline,
//     isLoading: timelineLoading,
//     error: timelineError
//   } = useQuery({
//     queryKey: ['candidate-timeline', id],
//     queryFn: () => fetchCandidateTimeline(id),
//     enabled: !!id,
//     staleTime: 1 * 60 * 1000
//   })

//   // Query for candidate notes
//   const {
//     data: notes,
//     isLoading: notesLoading,
//     error: notesError,
//     refetch: refetchNotes
//   } = useQuery({
//     queryKey: ['candidate-notes', id],
//     queryFn: () => fetchCandidateNotes(id),
//     enabled: !!id,
//     staleTime: 30 * 1000 // 30 seconds
//   })

//   // Add note mutation
//   const addNoteMutation = useMutation({
//     mutationFn: (noteData) => addCandidateNote(id, noteData),
//     onSuccess: () => {
//       toast.success('Note added successfully!')
//       queryClient.invalidateQueries(['candidate-notes', id])
//       queryClient.invalidateQueries(['candidate-timeline', id])
//     },
//     onError: (error) => {
//       toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
//     }
//   })

//   return {
//     // Data
//     candidate: candidate || candidates.selectedCandidate,
//     timeline: timeline || candidates.timeline,
//     notes: notes || candidates.notes,
    
//     // Loading states
//     loading: candidateLoading,
//     timelineLoading,
//     notesLoading,
    
//     // Errors
//     error: candidateError?.message || timelineError?.message || notesError?.message,
    
//     // Actions
//     addNote: addNoteMutation.mutateAsync,
//     refetchNotes,
//     clearCandidate: clearSelectedCandidate,
    
//     // Mutation states
//     isAddingNote: addNoteMutation.isPending
//   }
// }

// export function useCandidateSearch() {
//   const { candidates } = useStore()
  
//   const searchCandidates = (searchTerm) => {
//     if (!searchTerm) return candidates.items
    
//     return candidates.items.filter(candidate =>
//       candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   }
  
//   return { searchCandidates }
// }


































import { useStore } from '../store'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { candidatesApi } from '../services/api'
import { toast } from 'sonner'
import { SUCCESS_MESSAGES, ERROR_MESSAGES, CANDIDATE_STAGES } from '../utils/constants'
import { groupBy } from '../utils/helpers'

export function useCandidates() {
  const candidates = useStore(state => state.candidates)
  const fetchCandidates = useStore(state => state.fetchCandidates)
  const fetchAllCandidatesForKanban = useStore(state => state.fetchAllCandidatesForKanban)
  const setCandidateFilters = useStore(state => state.setCandidateFilters)
  const setCandidatesPage = useStore(state => state.setCandidatesPage)
  const setCandidatesPageSize = useStore(state => state.setCandidatesPageSize)
  const createCandidate = useStore(state => state.createCandidate)
  const updateCandidate = useStore(state => state.updateCandidate)
  const moveCandidateStage = useStore(state => state.moveCandidateStage)
  const clearCandidatesError = useStore(state => state.clearCandidatesError)

  const queryClient = useQueryClient()

  // Query for candidates list
  const {
    data: candidatesData,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['candidates', candidates.filters, candidates.pagination],
    queryFn: async () => {
      const { filters, pagination } = candidates
      const response = await candidatesApi.getAll({
        search: filters.search,
        stage: filters.stage,
        page: pagination.page,
        pageSize: pagination.pageSize
      })
      return response
    },
    staleTime: 2 * 60 * 1000,
    keepPreviousData: true
  })

  // Query for kanban data
  const {
    data: kanbanData,
    isLoading: kanbanLoading,
    refetch: refetchKanban
  } = useQuery({
    queryKey: ['candidates-kanban'],
    queryFn: async () => {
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
      
      return { data: candidates, kanbanData }
    },
    staleTime: 2 * 60 * 1000
  })

  // Create candidate mutation
  const createCandidateMutation = useMutation({
    mutationFn: createCandidate,
    onSuccess: () => {
      toast.success('Candidate created successfully!')
      queryClient.invalidateQueries(['candidates'])
      queryClient.invalidateQueries(['candidates-kanban'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Update candidate mutation
  const updateCandidateMutation = useMutation({
    mutationFn: ({ id, updates }) => updateCandidate(id, updates),
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.CANDIDATE_UPDATED)
      queryClient.invalidateQueries(['candidates'])
      queryClient.invalidateQueries(['candidates-kanban'])
      queryClient.invalidateQueries(['candidate'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Move candidate stage mutation
  const moveCandidateMutation = useMutation({
    mutationFn: ({ candidateId, newStage }) => moveCandidateStage(candidateId, newStage),
    onSuccess: () => {
      toast.success('Candidate stage updated successfully!')
      queryClient.invalidateQueries(['candidates'])
      queryClient.invalidateQueries(['candidates-kanban'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  return {
    // Data
    candidates: candidatesData?.data || candidates.items,
    kanbanData: kanbanData?.kanbanData || candidates.kanbanData,
    filters: candidates.filters,
    pagination: candidatesData?.pagination || candidates.pagination,
    loading: isLoading,
    kanbanLoading,
    error: error?.message || candidates.error,

    // Actions
    fetchCandidates,               // ✅ exposed
    fetchAllCandidatesForKanban,   // ✅ exposed
    refetch,
    refetchKanban,
    setFilters: setCandidateFilters,
    setPage: setCandidatesPage,
    setPageSize: setCandidatesPageSize,
    clearError: clearCandidatesError,

    // Mutations
    createCandidate: createCandidateMutation.mutateAsync,
    updateCandidate: updateCandidateMutation.mutateAsync,
    moveCandidate: moveCandidateMutation.mutateAsync,

    // Mutation states
    isCreating: createCandidateMutation.isPending,
    isUpdating: updateCandidateMutation.isPending,
    isMoving: moveCandidateMutation.isPending
  }
}

export function useCandidate(id) {
  const {
    data: candidate,
    isLoading: candidateLoading,
    error: candidateError
  } = useQuery({
    queryKey: ['candidate', id],
    queryFn: async () => {
      const response = await candidatesApi.getById(id)
      return response
    },
    enabled: !!id,
    staleTime: 2 * 60 * 1000
  })

  // Query for candidate timeline
  const {
    data: timeline,
    isLoading: timelineLoading,
    error: timelineError
  } = useQuery({
    queryKey: ['candidate-timeline', id],
    queryFn: async () => {
      const response = await candidatesApi.getTimeline(id)
      return response
    },
    enabled: !!id,
    staleTime: 1 * 60 * 1000
  })

  // Query for candidate notes
  const {
    data: notes,
    isLoading: notesLoading,
    error: notesError,
    refetch: refetchNotes
  } = useQuery({
    queryKey: ['candidate-notes', id],
    queryFn: async () => {
      const response = await candidatesApi.getNotes(id)
      return response
    },
    enabled: !!id,
    staleTime: 30 * 1000 // 30 seconds
  })

  return {
    // Data
    candidate: candidate || null,
    timeline: timeline || [],
    notes: notes || [],
    
    // Loading states
    loading: candidateLoading,
    timelineLoading,
    notesLoading,
    
    // Errors
    error: candidateError?.message || timelineError?.message || notesError?.message,
    
    // Actions
    refetchNotes
  }
}
