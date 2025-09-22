import { motion } from 'framer-motion'
import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core'
import KanbanColumn from './KanbanColumn'
import CandidateCard from './CandidateCard'
import { SkeletonListItem } from '../common/LoadingSpinner'
import { useCandidateKanban } from '../../hooks/useDragAndDrop'
import { useCandidates } from '../../hooks/useCandidates'
import { CANDIDATE_STAGES, STAGE_LABELS } from '../../utils/constants'
import { Users } from 'lucide-react'

function KanbanBoard({ kanbanData = {}, loading, searchTerm = '' }) {
  const { moveCandidate } = useCandidates()
  
  const {
    sensors,
    activeId,
    activeCandidate,
    handlers
  } = useCandidateKanban(kanbanData, moveCandidate)

  // Filter candidates based on search term
  const filterCandidates = (candidates) => {
    if (!searchTerm) return candidates
    
    return candidates.filter(candidate =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const columnVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.15 }
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Object.keys(CANDIDATE_STAGES).map((stage) => (
          <div key={stage} className="bg-gray-50 rounded-lg p-3 space-y-3">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
              <div className="h-4 bg-gray-200 rounded animate-pulse w-20"></div>
              <div className="h-5 bg-gray-200 rounded-full animate-pulse w-6"></div>
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={`kanban-skeleton-${i}`} className="bg-white rounded-lg border p-3">
                <div className="flex items-start space-x-3">
                  <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  // Check if there are any candidates after filtering
  const hasFilteredCandidates = Object.values(kanbanData).some(candidates => 
    filterCandidates(candidates).length > 0
  )

  if (!hasFilteredCandidates) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center py-16"
      >
        <Users className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {searchTerm ? 'No candidates found' : 'No candidates in pipeline'}
        </h3>
        <p className="text-gray-600">
          {searchTerm 
            ? `No candidates match your search "${searchTerm}". Try adjusting your search terms.`
            : 'Add candidates to see them organized by stages in the pipeline.'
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
            Showing candidates matching "{searchTerm}" across all stages
          </p>
        </motion.div>
      )}

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        {...handlers}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4"
          style={{ minHeight: '600px' }}
        >
          {Object.entries(CANDIDATE_STAGES).map(([stage, stageKey]) => {
            const candidates = kanbanData[stageKey] || []
            const filteredCandidates = filterCandidates(candidates)
            
            return (
              <motion.div key={stage} variants={columnVariants}>
                <KanbanColumn
                  id={stageKey}
                  title={STAGE_LABELS[stageKey]}
                  candidates={filteredCandidates}
                  stage={stageKey}
                  searchTerm={searchTerm}
                />
              </motion.div>
            )
          })}
        </motion.div>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeCandidate && (
            <div className="transform rotate-2 shadow-2xl max-w-sm">
              <CandidateCard 
                candidate={activeCandidate} 
                isDragOverlay
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Stage Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.15 }}
        className="bg-white rounded-lg border p-4"
      >
        <h3 className="text-base font-medium text-gray-900 mb-3">Pipeline Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(CANDIDATE_STAGES).map(([stage, stageKey]) => {
            const candidates = kanbanData[stageKey] || []
            const filteredCount = filterCandidates(candidates).length
            const totalCount = candidates.length
            
            return (
              <div key={stage} className="text-center">
                <div className="text-xl font-bold text-blue-600">
                  {searchTerm ? filteredCount : totalCount}
                </div>
                <div className="text-xs text-gray-600">{STAGE_LABELS[stageKey]}</div>
                {searchTerm && totalCount !== filteredCount && (
                  <div className="text-xs text-gray-400">
                    of {totalCount} total
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export default KanbanBoard