import { motion as Motion } from 'framer-motion'
import { useEffect, useState, useMemo } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import JobsList from '../components/jobs/JobsList'
import JobModal from '../components/jobs/JobModal'
import JobFilters from '../components/jobs/JobFilters'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useJobs } from '../hooks/useJobs'
import { useStore } from '../store'
import { debounce } from '../utils/helpers'

function JobsBoard() {
  const [showFilters, setShowFilters] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  const { 
    jobs, 
    pagination, 
    loading, 
    error,
    setFilters
  } = useJobs()
  
  const { openJobModal } = useStore()

  // Memoized debounced search function
  const debouncedSearch = useMemo(
    () => debounce((term) => {
      setFilters({ search: term })
    }, 300),
    [setFilters]
  )

  useEffect(() => {
    debouncedSearch(searchTerm)
  }, [searchTerm, debouncedSearch])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  if (loading && jobs.length === 0) {
    return <LoadingSpinner text="Loading jobs..." />
  }

  return (
    <Motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <Motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Jobs</h1>
          <p className="text-gray-600 mt-2">Manage your job postings and track applications</p>
        </div>
        <Button 
          onClick={() => openJobModal('create')}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Job
        </Button>
      </Motion.div>

      {/* Search and Filters */}
      <Motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search jobs by title, location, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : ''}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </Motion.div>

      {/* Filters Panel */}
      {showFilters && (
        <Motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.15 }}
          variants={itemVariants}
        >
          <JobFilters />
        </Motion.div>
      )}

      {/* Error State */}
      {error && (
        <Motion.div variants={itemVariants}>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => window.location.reload()}
              className="mt-2"
            >
              Try Again
            </Button>
          </div>
        </Motion.div>
      )}

      {/* Jobs List */}
      <Motion.div variants={itemVariants}>
        <JobsList jobs={jobs} pagination={pagination} loading={loading} />
      </Motion.div>

      {/* Job Modal */}
      <JobModal />
    </Motion.div>
  )
}

export default JobsBoard