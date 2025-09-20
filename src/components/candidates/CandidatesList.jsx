import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import VirtualizedList from './VirtualizedList'
import CandidateCard from './CandidateCard'
import JobPagination from '../jobs/JobPagination'
import { SkeletonListItem } from '../common/LoadingSpinner'
import { useCandidateVirtualization } from '../../hooks/useVirtualization'

function CandidatesList({ candidates = [], pagination, loading, searchTerm = '' }) {
  const {
    parentRef,
    visibleItems,
    totalSize,
    filteredCandidates,
    totalCount
  } = useCandidateVirtualization(candidates, searchTerm)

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

  if (loading && candidates.length === 0) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonListItem key={i} />
        ))}
      </div>
    )
  }

  if (filteredCandidates.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center py-16"
      >
        <Users className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {searchTerm ? 'No candidates found' : 'No candidates yet'}
        </h3>
        <p className="text-gray-600 mb-6">
          {searchTerm 
            ? `No candidates match your search "${searchTerm}". Try adjusting your search terms.`
            : 'Add your first candidate to get started with the hiring process.'
          }
        </p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search Results Info */}
      {searchTerm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4"
        >
          <p className="text-blue-800">
            Found <span className="font-semibold">{totalCount}</span> candidates matching "{searchTerm}"
          </p>
        </motion.div>
      )}

      {/* Virtualized List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-lg border"
      >
        <VirtualizedList
          ref={parentRef}
          height={600}
          totalSize={totalSize}
          className="virtual-container"
        >
          {visibleItems.map((virtualItem) => (
            <motion.div
              key={virtualItem.item.id}
              variants={itemVariants}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
              className="virtual-item"
            >
              <div className="p-4 border-b border-gray-100 last:border-b-0">
                <CandidateCard 
                  candidate={virtualItem.item} 
                  searchTerm={searchTerm}
                />
              </div>
            </motion.div>
          ))}
        </VirtualizedList>
      </motion.div>

      {/* Pagination - only show if not searching */}
      {!searchTerm && pagination && pagination.totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
        >
          <JobPagination pagination={pagination} />
        </motion.div>
      )}

      {/* Loading overlay for page changes */}
      {loading && candidates.length > 0 && (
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

export default CandidatesList