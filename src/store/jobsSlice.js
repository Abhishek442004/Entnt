import { jobsApi } from '../services/api'
import { optimisticReorder, rollbackReorder } from '../utils/dragDropUtils'
import { JOB_STATUSES, DEFAULT_PAGE_SIZE } from '../utils/constants'

export const createJobsSlice = (set, get) => ({
  jobs: {
    items: [],
    loading: false,
    error: null,
    filters: {
      search: '',
      status: '',
      tags: []
    },
    pagination: {
      page: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      total: 0,
      totalPages: 0
    },
    sort: 'order'
  },

  // Actions
  fetchJobs: async () => {
    set(state => ({
      jobs: { ...state.jobs, loading: true, error: null }
    }))

    try {
      const { filters, pagination, sort } = get().jobs
      const response = await jobsApi.getAll({
        search: filters.search,
        status: filters.status,
        page: pagination.page,
        pageSize: pagination.pageSize,
        sort
      })

      set(state => ({
        jobs: {
          ...state.jobs,
          items: response.data,
          pagination: response.pagination,
          loading: false
        }
      }))
    } catch (error) {
      set(state => ({
        jobs: {
          ...state.jobs,
          error: error.message,
          loading: false
        }
      }))
    }
  },

  setJobFilters: (filters) => {
    set(state => ({
      jobs: {
        ...state.jobs,
        filters: { ...state.jobs.filters, ...filters },
        pagination: { ...state.jobs.pagination, page: 1 }
      }
    }))
    // Don't call fetchJobs here - let useQuery handle the refetch
  },

  setJobsPage: (page) => {
    set(state => ({
      jobs: {
        ...state.jobs,
        pagination: { ...state.jobs.pagination, page }
      }
    }))
    // Don't call fetchJobs here - let useQuery handle the refetch
  },

  setJobsPageSize: (pageSize) => {
    set(state => ({
      jobs: {
        ...state.jobs,
        pagination: { ...state.jobs.pagination, pageSize, page: 1 }
      }
    }))
    // Don't call fetchJobs here - let useQuery handle the refetch
  },

  setJobsSort: (sort) => {
    set(state => ({
      jobs: { ...state.jobs, sort }
    }))
    // Don't call fetchJobs here - let useQuery handle the refetch
  },

  createJob: async (jobData) => {
    try {
      const newJob = await jobsApi.create(jobData)
      
      // Add to current items if it matches filters
      set(state => {
        const items = [...state.jobs.items, newJob]
        return {
          jobs: {
            ...state.jobs,
            items,
            pagination: {
              ...state.jobs.pagination,
              total: state.jobs.pagination.total + 1
            }
          }
        }
      })

      return newJob
    } catch (error) {
      set(state => ({
        jobs: { ...state.jobs, error: error.message }
      }))
      throw error
    }
  },

  updateJob: async (id, updates) => {
    try {
      const updatedJob = await jobsApi.update(id, updates)
      
      set(state => ({
        jobs: {
          ...state.jobs,
          items: state.jobs.items.map(job =>
            job.id === id ? updatedJob : job
          )
        }
      }))

      return updatedJob
    } catch (error) {
      set(state => ({
        jobs: { ...state.jobs, error: error.message }
      }))
      throw error
    }
  },

  archiveJob: async (id) => {
    return get().updateJob(id, { status: JOB_STATUSES.ARCHIVED })
  },

  unarchiveJob: async (id) => {
    return get().updateJob(id, { status: JOB_STATUSES.ACTIVE })
  },

  reorderJobs: async (activeId, overId) => {
    const { jobs } = get()
    const originalItems = [...jobs.items]
    
    try {
      // Optimistic update
      const optimisticItems = optimisticReorder(jobs.items, activeId, overId)
      set(state => ({
        jobs: { ...state.jobs, items: optimisticItems }
      }))

      // Calculate order values
      const activeItem = originalItems.find(item => item.id === activeId)
      const overItem = originalItems.find(item => item.id === overId)
      
      if (activeItem && overItem) {
        await jobsApi.reorder(activeId, activeItem.order, overItem.order)
      }
    } catch (error) {
      // Rollback on error
      set(state => ({
        jobs: {
          ...state.jobs,
          items: rollbackReorder(state.jobs.items, originalItems),
          error: error.message
        }
      }))
      throw error
    }
  },

  getJobById: (id) => {
    return get().jobs.items.find(job => job.id === id)
  },

  clearJobsError: () => {
    set(state => ({
      jobs: { ...state.jobs, error: null }
    }))
  }
})