import { motion } from 'framer-motion'
import { DndContext, closestCenter, DragOverlay } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import JobCard from './JobCard'
import DragDropJobList from './DragDropJobList'
import JobPagination from './JobPagination'
import { SkeletonCard } from '../common/LoadingSpinner'
import { useJobDragAndDrop } from '../../hooks/useDragAndDrop'
import { useJobs } from '../../hooks/useJobs'
import { Briefcase } from 'lucide-react'

function JobsList({ jobs = [], pagination, loading }) {
  const { reorderJobs } = useJobs()
  
  const {
    sensors,
    activeId,
    activeItem,
    jobIds,
    handlers
  } = useJobDragAndDrop(jobs, reorderJobs)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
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
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={`jobs-skeleton-${i}`} />
        ))}
      </div>
    )
  }

  if (jobs.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center py-16"
      >
        <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
        <p className="text-gray-600 mb-6">
          {pagination?.total > 0 
            ? 'Try adjusting your filters to find more jobs.'
            : 'Create your first job posting to get started.'
          }
        </p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        {...handlers}
      >
        <SortableContext items={jobIds} strategy={verticalListSortingStrategy}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {jobs.map((job) => (
              <motion.div key={job.id} variants={itemVariants}>
                <DragDropJobList job={job} />
              </motion.div>
            ))}
          </motion.div>
        </SortableContext>

        <DragOverlay>
          {activeItem && (
            <div className="transform rotate-2 shadow-2xl">
              <JobCard job={activeItem} isDragOverlay />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
        >
          <JobPagination pagination={pagination} />
        </motion.div>
      )}

      {/* Loading overlay for page changes */}
      {loading && jobs.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm font-medium text-gray-700">Updating...</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default JobsList