import { useStore } from '../store'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { jobsApi } from '../services/api'
import { toast } from 'sonner'
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants'

export function useJobs() {
  const {
    jobs,
    fetchJobs,
    setJobFilters,
    setJobsPage,
    setJobsPageSize,
    setJobsSort,
    createJob,
    updateJob,
    archiveJob,
    unarchiveJob,
    reorderJobs,
    clearJobsError
  } = useStore()

  const queryClient = useQueryClient()

  // Query for jobs list
  const {
    data: jobsData,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['jobs', jobs.filters, jobs.pagination, jobs.sort],
    queryFn: fetchJobs,
    staleTime: 5 * 60 * 1000, // 5 minutes
    keepPreviousData: true
  })

  // Create job mutation
  const createJobMutation = useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.JOB_CREATED)
      queryClient.invalidateQueries(['jobs'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Update job mutation
  const updateJobMutation = useMutation({
    mutationFn: ({ id, updates }) => updateJob(id, updates),
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.JOB_UPDATED)
      queryClient.invalidateQueries(['jobs'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Archive job mutation
  const archiveJobMutation = useMutation({
    mutationFn: archiveJob,
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.JOB_ARCHIVED)
      queryClient.invalidateQueries(['jobs'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Unarchive job mutation
  const unarchiveJobMutation = useMutation({
    mutationFn: unarchiveJob,
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.JOB_UNARCHIVED)
      queryClient.invalidateQueries(['jobs'])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Reorder jobs mutation
  const reorderJobsMutation = useMutation({
    mutationFn: ({ activeId, overId }) => reorderJobs(activeId, overId),
    onError: (error) => {
      toast.error(error.message || 'Failed to reorder jobs')
    }
  })

  return {
    // Data
    jobs: jobs.items,
    filters: jobs.filters,
    pagination: jobs.pagination,
    sort: jobs.sort,
    loading: isLoading,
    error: error?.message || jobs.error,

    // Actions
    refetch,
    setFilters: setJobFilters,
    setPage: setJobsPage,
    setPageSize: setJobsPageSize,
    setSort: setJobsSort,
    clearError: clearJobsError,

    // Mutations
    createJob: createJobMutation.mutateAsync,
    updateJob: updateJobMutation.mutateAsync,
    archiveJob: archiveJobMutation.mutateAsync,
    unarchiveJob: unarchiveJobMutation.mutateAsync,
    reorderJobs: reorderJobsMutation.mutateAsync,

    // Mutation states
    isCreating: createJobMutation.isPending,
    isUpdating: updateJobMutation.isPending,
    isArchiving: archiveJobMutation.isPending,
    isUnarchiving: unarchiveJobMutation.isPending,
    isReordering: reorderJobsMutation.isPending
  }
}

export function useJob(id) {
  const { getJobById } = useStore()

  const {
    data: job,
    isLoading,
    error
  } = useQuery({
    queryKey: ['job', id],
    queryFn: () => jobsApi.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000
  })

  return {
    job: job || getJobById(id),
    loading: isLoading,
    error: error?.message
  }
}