import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import JobCard from './JobCard'
import { cn } from '../../lib/utils'

function DragDropJobList({ job }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: job.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative',
        isDragging && 'z-50 opacity-50'
      )}
    >
      <div className="group relative">
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className={cn(
            'absolute left-2 top-1/2 transform -translate-y-1/2 z-10',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-150',
            'cursor-grab active:cursor-grabbing',
            'p-1 rounded hover:bg-gray-200'
          )}
        >
          <GripVertical className="h-4 w-4 text-gray-400" />
        </div>

        {/* Job Card */}
        <div className={cn(
          'transition-all duration-150',
          'group-hover:pl-8'
        )}>
          <JobCard job={job} />
        </div>
      </div>
    </div>
  )
}

export default DragDropJobList