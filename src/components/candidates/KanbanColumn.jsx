import { motion } from 'framer-motion'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import CandidateCard from './CandidateCard'
import { Badge } from '../ui/badge'
import { STAGE_COLORS } from '../../utils/constants'
import { cn } from '../../lib/utils'

function SortableCandidate({ candidate, searchTerm }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ 
    id: candidate.id,
    data: {
      type: 'candidate',
      candidate
    }
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'cursor-grab active:cursor-grabbing',
        isDragging && 'opacity-50'
      )}
    >
      <CandidateCard 
        candidate={candidate} 
        searchTerm={searchTerm}
        isDragOverlay={false}
      />
    </div>
  )
}

function KanbanColumn({ id, title, candidates = [], stage, searchTerm = '' }) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data: {
      type: 'column',
      stage
    }
  })

  const candidateIds = candidates.map(c => c.id)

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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'bg-gray-50 rounded-lg p-3 min-h-[600px] flex flex-col transition-all duration-150 w-full',
        isOver && 'bg-blue-50 border-2 border-blue-300 border-dashed'
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <h3 className="font-medium text-gray-900 text-sm">{title}</h3>
          <Badge 
            variant="secondary" 
            className={cn('text-xs px-2 py-1', STAGE_COLORS[stage])}
          >
            {candidates.length}
          </Badge>
        </div>
      </div>

      {/* Column Content */}
      <div className="flex-1 space-y-2">
        {candidates.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <div className="w-8 h-8 bg-gray-200 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-gray-400 text-xs">0</span>
            </div>
            <p className="text-xs">
              {searchTerm ? 'No matches' : `No candidates in ${title.toLowerCase()}`}
            </p>
          </div>
        ) : (
          <SortableContext items={candidateIds} strategy={verticalListSortingStrategy}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2"
            >
              {candidates.map((candidate) => (
                <motion.div key={candidate.id} variants={itemVariants}>
                  <div className="bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow duration-150">
                    <SortableCandidate 
                      candidate={candidate} 
                      searchTerm={searchTerm}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </SortableContext>
        )}
      </div>

      {/* Drop Indicator */}
      {isOver && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 40 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.15 }}
          className="border-2 border-dashed border-blue-400 rounded-lg bg-blue-100 flex items-center justify-center mt-3"
        >
          <span className="text-blue-600 text-sm font-medium">
            Drop candidate here
          </span>
        </motion.div>
      )}
    </div>
  )
}

export default KanbanColumn